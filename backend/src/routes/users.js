import { Router } from 'express'
import auth from '../middleware/auth.js'
import { supabase } from '../supabase.js'

const router = Router()
const publicProfileColumns = 'username, display_name, created_at'

function publicProfile(user) {
  return {
    username: user.username,
    displayName: user.display_name,
    createdAt: user.created_at,
  }
}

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
      user: publicProfile(user),
      followingCount: followedResult.count ?? 0,
      followerCount: followersResult.count ?? 0,
    })
  } catch (error) { return res.status(500).json({ error: 'User data failed to load.' })}
})

function listFollowProfiles(ownerColumn, profileColumn) {
  return async (req, res) => {
    const { page: pageParam = '1', limit: limitParam = '20' } = req.query
    if (typeof pageParam !== 'string' || !/^\d+$/.test(pageParam) ||
        typeof limitParam !== 'string' || !/^\d+$/.test(limitParam)) {
      return res.status(400).json({ error: 'page must be a positive integer and limit must be an integer from 1 to 100.' })
    }

    const page = Number(pageParam)
    const limit = Number(limitParam)
    const offset = (page - 1) * limit
    if (page < 1 || limit < 1 || limit > 100 || !Number.isSafeInteger(offset + limit)) {
      return res.status(400).json({ error: 'page or limit is out of range. Use page >= 1 and limit from 1 to 100.' })
    }

    try {
      const { data: user, error: userError } = await supabase
        .from('users')
        .select('id')
        .eq('username', req.params.username)
        .maybeSingle()

      if (userError) throw userError
      if (!user) return res.status(404).json({ error: 'User not found.' })

      // Supabase ranges include both endpoints. The extra row indicates another page.
      const { data: follows, error: followsError } = await supabase
        .from('follows')
        .select(`profile:users!${profileColumn}!inner(${publicProfileColumns})`)
        .eq(ownerColumn, user.id)
        .order(profileColumn)
        .range(offset, offset + limit)

      if (followsError) throw followsError

      return res.json({
        users: follows.slice(0, limit).map(({ profile }) => publicProfile(profile)),
        page,
        limit,
        hasMore: follows.length > limit,
      })
    } catch { return res.status(500).json({ error: 'Follow list failed to load.' }) }
  }
}

router.get('/:username/followers', listFollowProfiles('followed_id', 'follower_id'))
router.get('/:username/following', listFollowProfiles('follower_id', 'followed_id'))

export default router
