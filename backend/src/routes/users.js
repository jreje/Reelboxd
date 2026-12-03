import { Router } from 'express'
import auth from '../middleware/auth.js'
import { supabase } from '../supabase.js'

const router = Router()

// `POST /api/users`
router.post('/', auth, async (req, res) => {
  const { username, displayName } = req.body ?? {}

  if (typeof username !== 'string' || !username.trim() ||
      typeof displayName !== 'string' || !displayName.trim()) {
    return res.status(400).json({ error: 'username and displayName must be non-empty strings.' })
  }

  try {
    const { error } = await supabase
      .from('users')
      .insert({ id: res.locals.user.id, username, display_name: displayName })

    if (error) throw error
  } catch (error) { return res.status(500).json({ error: 'User failed to be created.' }) }

  return res.status(201).json({ message: 'User created successfully.' })
})

// `GET /api/users/:username`
router.get('/:username', async (req, res) => {
  const username = String(req.params.username)

  try {
    const { data: user, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('username', username)
      .maybeSingle()

    if (userError) throw userError

    if (!user) return res.status(404).json({ error: 'User not found.' })

    const [followedResult, followersResult] = await Promise.all([
      supabase
        .from('follows')
        .select('*', { count: 'exact', head: true })
        .eq('follower_id', user.id),
      supabase
        .from('follows')
        .select('*', { count: 'exact', head: true })
        .eq('followed_id', user.id),
    ])

    const error = followedResult.error ?? followersResult.error
    if (error) throw error

    return res.json({
      user: {
        username: user.username,
        displayName: user.display_name,
        createdAt: user.created_at,
      },
      followingCount: followedResult.count ?? 0,
      followerCount: followersResult.count ?? 0,
    })
  } catch (error) { return res.status(500).json({ error: 'User data failed to load.' })}
})

export default router
