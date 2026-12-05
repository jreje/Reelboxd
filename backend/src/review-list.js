import auth from './middleware/auth.js'
import { supabase } from './supabase.js'
import { fetchTmdb, TmdbHttpError } from './tmdb.js'

export function optionalReviewAuth(req, res, next) {
  res.set('Cache-Control', 'no-store')
  if (req.headers.authorization === undefined) return next()
  return auth(req, res, next)
}

export async function fetchReviewMovie(movieId) {
  try {
    const movie = await fetchTmdb(`/movie/${movieId}`)
    return {
      id: movie.id,
      title: movie.title,
      posterPath: movie.poster_path,
      releaseDate: movie.release_date,
    }
  } catch (error) {
    if (error instanceof TmdbHttpError && error.status === 404) return null
    throw error
  }
}

export async function sendReviewPage(res, filterColumn, filterValue, { page, limit, offset }) {
  const { data: reviews, error: reviewsError } = await supabase
    .from('reviews')
    .select('id, movie_id, score, review, created_at, likes(count)')
    .eq(filterColumn, filterValue)
    .order('created_at', { ascending: false })
    .order('id', { ascending: false })
    .range(offset, offset + limit)

  if (reviewsError) throw reviewsError

  const pageReviews = reviews.slice(0, limit)
  const likedReviewIds = new Set()
  if (res.locals.user && pageReviews.length) {
    const { data: likes, error: likesError } = await supabase
      .from('likes')
      .select('review_id')
      .eq('user_id', res.locals.user.id)
      .in('review_id', pageReviews.map(row => row.id))

    if (likesError) throw likesError

    for (const like of likes) likedReviewIds.add(like.review_id)
  }

  const movieIds = new Set(pageReviews.map(row => row.movie_id))
  const movies = await Promise.all(
    Array.from(movieIds, async movieId => [movieId, await fetchReviewMovie(movieId)]),
  )
  const moviesById = new Map(movies)

  return res.json({
    reviews: pageReviews.map(row => ({
      id: row.id,
      movieId: row.movie_id,
      movie: moviesById.get(row.movie_id),
      score: row.score,
      review: row.review,
      liked: likedReviewIds.has(row.id),
      likeCount: row.likes[0]?.count ?? 0,
      createdAt: row.created_at,
    })),
    page,
    hasMore: reviews.length > limit,
  })
}
