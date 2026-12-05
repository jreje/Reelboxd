import { Router } from 'express'
import { supabase } from '../supabase.js'
import { fetchTmdb, TmdbHttpError } from '../tmdb.js'

const router = Router()

async function findLikeTarget(req, res, next) {
  const { reviewId } = req.params
  if (!/^[1-9]\d{0,18}$/.test(reviewId) || BigInt(reviewId) > 9_223_372_036_854_775_807n) {
    return res.status(400).json({ error: 'Review ID must be a positive 64-bit integer.' })
  }

  try {
    const { data: review, error } = await supabase
      .from('reviews')
      .select('id')
      .eq('id', reviewId)
      .maybeSingle()

    if (error) throw error
    if (!review) return res.status(404).json({ error: 'Review not found.' })
    
    res.locals.reviewId = reviewId
  } catch {
    return res.status(500).json({ error: 'Review data failed to load.' })
  }
  
  return next()
}

router.post('/', async (req, res) => {
  const { movieId, score, review, liked } = req.body ?? {}

  if (!Number.isInteger(movieId) || movieId < 1 || movieId > 2_147_483_647) {
    return res.status(400).json({ error: 'movieId must be a positive 32-bit integer.' })
  }
  if (!Number.isInteger(score) || score < 1 || score > 5) {
    return res.status(400).json({ error: 'score must be an integer from 1 to 5.' })
  }
  if (typeof review !== 'string' || review.length > 5000) {
    return res.status(400).json({ error: 'review must be a string of at most 5000 characters.' })
  }

  try {
    await fetchTmdb(`/movie/${movieId}`)
  } catch (error) {
    if (error instanceof TmdbHttpError && error.status === 404) {
      return res.status(404).json({ error: 'Movie not found.' })
    }
    return res.status(502).json({ error: 'Movie details are unavailable.' })
  }

  try {
    const { data: created, error } = await supabase
      .from('reviews')
      .insert({ user_id: res.locals.user.id, movie_id: movieId, score, review: review.trim() })
      .select('id')
      .single()

    if (error?.code === '23503') return res.status(409).json({ error: 'Your account has no profile yet.' })
    if (error) throw error

    let isLiked = false
    if (liked === true) {
      const { error: likeError } = await supabase
        .from('likes')
        .insert({ user_id: res.locals.user.id, review_id: created.id })

      if (likeError) console.error(likeError)
      else isLiked = true
    }

    return res.status(201).json({ id: created.id, liked: isLiked })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ error: 'Review failed to save.' })
  }
})

router.route('/:reviewId/like')
  .put(findLikeTarget, async (_req, res) => {
    try {
      const { error } = await supabase.from('likes').upsert({
        user_id: res.locals.user.id,
        review_id: res.locals.reviewId,
      }, { onConflict: 'user_id,review_id', ignoreDuplicates: true })

      if (error) throw error

      return res.status(204).end()
    } catch { return res.status(500).json({ error: 'Like failed.' })}
  })
  .delete(findLikeTarget, async (_req, res) => {
    try {
      const { error } = await supabase
        .from('likes')
        .delete()
        .eq('user_id', res.locals.user.id)
        .eq('review_id', res.locals.reviewId)

      if (error) throw error

      return res.status(204).end()
    } catch { return res.status(500).json({ error: 'Unlike failed.' })}
  })

export default router
