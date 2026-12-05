import { Router } from 'express'
import { GeminiError } from '../gemini.js'
import { MOODS, recommend } from '../recommender.js'
import { supabase } from '../supabase.js'
import { fetchTmdb } from '../tmdb.js'

const router = Router()
const MAX_REVIEWS = 30
const MAX_REVIEW_CHARS = 1500
const MAX_NOTES_CHARS = 500
const MAX_EXCLUDED = 50
const MAX_REQUESTS_PER_MINUTE = 5
const requestLog = new Map()

function limitPerUser(_req, res, next) {
  const userId = res.locals.user.id
  const now = Date.now()
  const recent = (requestLog.get(userId) ?? []).filter((time) => now - time < 60_000)

  if (recent.length >= MAX_REQUESTS_PER_MINUTE) {
    return res.status(429).json({ error: 'Too many requests. Please wait a minute and try again.' })
  }

  requestLog.set(userId, [...recent, now])
  return next()
}

async function loadReviews(userId) {
  const { data, error } = await supabase
    .from('reviews')
    .select('id, movie_id, score, review')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(1000)

  if (error) throw error
  return data
}

async function describeReviews(rows, includeText) {
  if (rows.length === 0) return []

  const { data: likes, error } = await supabase
    .from('likes')
    .select('review_id')
    .eq('user_id', rows[0].user_id)
    .in('review_id', rows.map((row) => row.id))

  if (error) throw error
  const hearted = new Set(likes.map((like) => like.review_id))

  const described = await Promise.all(rows.map(async (row) => {
    const movie = await fetchTmdb(`/movie/${row.movie_id}`).catch(() => null)
    if (!movie) return null
    return {
      id: String(row.id),
      title: movie.title,
      year: movie.release_date?.slice(0, 4) ?? null,
      genres: movie.genres?.map((genre) => genre.name) ?? [],
      score: row.score,
      hearted: hearted.has(row.id),
      text: includeText ? (row.review ?? '').slice(0, MAX_REVIEW_CHARS) : '',
    }
  }))

  return described.filter(Boolean)
}

router.get('/stats', async (_req, res) => {
  res.set('Cache-Control', 'no-store')

  try {
    const rows = await loadReviews(res.locals.user.id)
    const total = rows.reduce((sum, row) => sum + row.score, 0)

    return res.json({
      filmsWatched: new Set(rows.map((row) => row.movie_id)).size,
      reviews: rows.filter((row) => row.review?.trim()).length,
      averageRating: rows.length ? total / rows.length : null,
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ error: 'Stats failed to load.' })
  }
})

router.post('/', limitPerUser, async (req, res) => {
  const { moods = [], notes = '', onlyUnwatched = true, useReviews = true, exclude = [] } = req.body ?? {}

  if (!Array.isArray(moods) || !moods.every((mood) => Object.hasOwn(MOODS, mood))) {
    return res.status(400).json({ error: 'moods contains an unknown value.' })
  }
  if (typeof notes !== 'string' || notes.length > MAX_NOTES_CHARS) {
    return res.status(400).json({ error: `notes must be a string of at most ${MAX_NOTES_CHARS} characters.` })
  }
  if (typeof onlyUnwatched !== 'boolean' || typeof useReviews !== 'boolean') {
    return res.status(400).json({ error: 'onlyUnwatched and useReviews must be booleans.' })
  }
  if (!Array.isArray(exclude) || !exclude.every(Number.isInteger)) {
    return res.status(400).json({ error: 'exclude must be a list of movie IDs.' })
  }

  try {
    const rows = (await loadReviews(res.locals.user.id)).map((row) => ({ ...row, user_id: res.locals.user.id }))
    const recent = rows.slice(0, MAX_REVIEWS)
    const reviews = await describeReviews(recent, useReviews)
    const excluded = exclude.slice(-MAX_EXCLUDED)

    const excludedTitles = await Promise.all(excluded.map(async (id) => {
      const movie = await fetchTmdb(`/movie/${id}`).catch(() => null)
      return movie?.title
    }))
    const watchedTitles = onlyUnwatched ? reviews.map((review) => review.title) : []

    const result = await recommend({
      reviews,
      moods,
      notes: notes.trim(),
      doNotRecommend: [...watchedTitles, ...excludedTitles.filter(Boolean)],
      excludeIds: [...excluded, ...(onlyUnwatched ? rows.map((row) => row.movie_id) : [])],
    })

    return res.json({ ...result, reviewCount: reviews.length })
  } catch (error) {
    console.error(error)
    if (error instanceof GeminiError && error.status === 429) {
      return res.status(429).json({ error: 'The AI service is over its limit. Please try again later.' })
    }
    return res.status(502).json({ error: 'Recommendations are unavailable right now.' })
  }
})

export default router
