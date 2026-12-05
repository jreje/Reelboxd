import { Router } from 'express'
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

router.get('/:movieId', async (req, res) => {
  const { movieId } = req.params
  if (!/^\d+$/.test(movieId) || Number(movieId) < 1 || Number(movieId) > 2_147_483_647) {
    return res.status(400).json({ error: 'Movie ID must be a positive 32-bit integer.' })
  }

  try {
    const movie = await fetchTmdb(`/movie/${movieId}`)
    return res.json(movie)
  } catch (error) {
    if (error instanceof TmdbHttpError && error.status === 404) {
      return res.status(404).json({ error: 'Movie not found.' })
    }

    return res.status(502).json({ error: 'Movie details are unavailable.' })
  }
})

export default router
