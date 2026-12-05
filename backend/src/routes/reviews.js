import { Router } from 'express'
import { supabase } from '../supabase.js'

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
