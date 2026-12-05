import { Router } from 'express'
import auth from '../middleware/auth.js'
import { parsePagination } from '../pagination.js'
import { optionalReviewAuth, sendReviewPage } from '../review-list.js'
import { supabase } from '../supabase.js'
import { fetchTmdb, TmdbHttpError } from '../tmdb.js'

const router = Router()
const PAGE_SIZE = 5
const TMDB_PAGE_SIZE = 20
const TMDB_MAX_PAGES = 500
const MAX_PAGES = TMDB_MAX_PAGES * TMDB_PAGE_SIZE / PAGE_SIZE

router.get('/search/:movieName', async (req, res) => {
  const query = req.params.movieName.trim()
  if (!query) {
    return res.status(400).json({ error: 'Movie name is required.' })
  }

  const pageParam = req.query.page ?? '1'
  const page = Number(pageParam)
  if (typeof pageParam !== 'string' || !/^\d+$/.test(pageParam) || page < 1 || page > MAX_PAGES) {
    return res.status(400).json({ error: `Page must be an integer from 1 to ${MAX_PAGES}.` })
  }

  const offset = (page - 1) * PAGE_SIZE
  const tmdbPage = Math.floor(offset / TMDB_PAGE_SIZE) + 1
  const start = offset % TMDB_PAGE_SIZE

  try {
    const { results, total_results } = await fetchTmdb('/search/movie', { query, page: tmdbPage })
    const hasMore = page < MAX_PAGES && offset + PAGE_SIZE < total_results
    const movies = results.slice(start, start + PAGE_SIZE).map(({ id, title, poster_path, release_date }) => ({
      id,
      title,
      poster: poster_path ?? null,
      releaseDate: release_date || null,
    }))

    return res.json({ page, hasMore, results: movies })
  } catch {
    return res.status(502).json({ error: 'Movie search is unavailable.' })
  }
})

router.get('/random', async (req, res) => {
  try {
    const page = Math.floor(Math.random() * 20) + 1

    const { results } = await fetchTmdb('/movie/popular', {
      page,
    })

    const movies = results.filter(
      movie => movie.poster_path && movie.backdrop_path
    )

    if (!movies.length) {
      return res.status(404).json({
        error: 'No movies found.',
      })
    }

    const movie = movies[Math.floor(Math.random() * movies.length)]

    return res.json({
      id: movie.id,
      title: movie.title,
      poster: movie.poster_path,
      backdrop: movie.backdrop_path,
      overview: movie.overview,
      releaseDate: movie.release_date,
    })
  } catch {
    return res.status(502).json({
      error: 'Random movie is unavailable.',
    })
  }
})

router.get('/featured', async (_req, res) => {
  try {
    const { results } = await fetchTmdb('/trending/movie/week')
    const movies = results
      .filter((movie) => movie.poster_path)
      .slice(0, 4)
      .map(({ id, title, poster_path }) => ({ id, title, posterPath: poster_path }))

    return res.json({ movies })
  } catch {
    return res.status(502).json({ error: 'Featured films are unavailable.' })
  }
})

router.get('/spotlight', async (_req, res) => {
  try {
    const { results } = await fetchTmdb('/trending/movie/week')
    const candidates = results.filter((movie) => movie.poster_path).slice(4, 10)

    for (const { id } of candidates) {
      const movie = await fetchTmdb(`/movie/${id}`, { append_to_response: 'videos' })
      const hasTrailer = movie.videos.results.some((video) => video.site === 'YouTube' && video.type === 'Trailer')
      if (hasTrailer) return res.json(movie)
    }

    return res.status(404).json({ error: 'No spotlight film right now.' })
  } catch {
    return res.status(502).json({ error: 'The spotlight is unavailable.' })
  }
})

const MOVIE_LISTS = {
  popular: () => ['/trending/movie/week'],
  'now-playing': () => ['/movie/now_playing', { region: 'US' }],
  'top-rated': () => ['/discover/movie', {
    sort_by: 'vote_average.desc',
    'vote_count.gte': '5000',
  }],
  upcoming: () => ['/discover/movie', {
    sort_by: 'popularity.desc',
    'primary_release_date.gte': new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
  }],
}

router.get('/lists/:list', async (req, res) => {
  const { list } = req.params
  if (!Object.hasOwn(MOVIE_LISTS, list)) {
    return res.status(404).json({ error: 'Film list not found.' })
  }

  try {
    const { results } = await fetchTmdb(...MOVIE_LISTS[list]())
    const films = results
      .filter((movie) => movie.poster_path)
      .map(({ id, title, poster_path, release_date }) => ({
        id,
        title,
        posterPath: poster_path,
        releaseDate: release_date || null,
      }))

    return res.json({ films })
  } catch {
    return res.status(502).json({ error: 'Films are unavailable.' })
  }
})

function validateMovieId(req, res, next) {
  const { movieId } = req.params
  if (!/^\d+$/.test(movieId) || Number(movieId) < 1 || Number(movieId) > 2_147_483_647) {
    return res.status(400).json({ error: 'Movie ID must be a positive 32-bit integer.' })
  }
  return next()
}

router.get('/:movieId/reviews', optionalReviewAuth, validateMovieId, async (req, res) => {
  const pagination = parsePagination(req.query)
  if (pagination.error) return res.status(400).json({ error: pagination.error })

  try {
    return await sendReviewPage(res, 'movie_id', req.params.movieId, pagination)
  } catch {
    return res.status(500).json({ error: 'Reviews failed to load.' })
  }
})

router.post('/:movieId/reviews', auth, validateMovieId, async (req, res) => {
  const { score, review } = req.body ?? {}
  if (!Number.isInteger(score) || score < -32_768 || score > 32_767) {
    return res.status(400).json({ error: 'Score must be a 16-bit integer.' })
  }
  if (typeof review !== 'string' || !review.trim()) {
    return res.status(400).json({ error: 'Review must be a non-empty string.' })
  }

  try {
    const { data: created, error } = await supabase
      .from('reviews')
      .insert({
        user_id: res.locals.user.id,
        movie_id: Number(req.params.movieId),
        score,
        review: review.trim(),
      })
      .select('id, movie_id, score, review, created_at')
      .single()

    if (error?.code === '23505') return res.status(409).json({ error: 'Review already exists.' })
    if (error?.code === '23514') return res.status(400).json({ error: 'Review data is invalid.' })
    if (error) throw error

    return res.status(201).json({
      review: {
        id: created.id,
        movieId: created.movie_id,
        score: created.score,
        review: created.review,
        createdAt: created.created_at,
      },
    })
  } catch {
    return res.status(500).json({ error: 'Review failed to be created.' })
  }
})

router.get('/:movieId', validateMovieId, async (req, res) => {
  const { movieId } = req.params

  try {
    const movie = await fetchTmdb(`/movie/${movieId}`, { append_to_response: 'credits,videos' })
    return res.json(movie)
  } catch (error) {
    if (error instanceof TmdbHttpError && error.status === 404) {
      return res.status(404).json({ error: 'Movie not found.' })
    }

    return res.status(502).json({ error: 'Movie details are unavailable.' })
  }
})

export default router
