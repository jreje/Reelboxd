import express, { Router } from 'express'
import { detectImageType, getAvatarUrl, getAvatarUrls, MAX_AVATAR_BYTES, uploadAvatar } from '../avatars.js'
import auth from '../middleware/auth.js'
import { parsePagination } from '../pagination.js'
import { fetchReviewMovie, optionalReviewAuth, sendReviewPage } from '../review-list.js'
import { supabase } from '../supabase.js'

const router = Router()
const publicProfileColumns = 'username, display_name, created_at'
const FAVORITE_FILMS = 4

function publicProfile(user, avatarUrl) {
  return {
    avatarUrl,
    username: user.username,
    displayName: user.display_name,
    createdAt: user.created_at,
  }
}

async function sendProfile(res, column, value) {
  try {
    const { data: user, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq(column, value)
      .maybeSingle()

    if (userError) throw userError

    if (!user) return res.status(404).json({ error: 'User not found.' })

    const viewerId = res.locals.user?.id
    const [followedResult, followersResult, reviewsResult, likesResult, viewerResult] = await Promise.all([
      supabase
        .from('follows')
        .select('*', { count: 'exact', head: true })
        .eq('follower_id', user.id),
      supabase
        .from('follows')
        .select('*', { count: 'exact', head: true })
        .eq('followed_id', user.id),
      supabase
        .from('reviews')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id),
      supabase
        .from('likes')
        .select('reviews!inner(user_id)', { count: 'exact', head: true })
        .eq('reviews.user_id', user.id),
      viewerId
        ? supabase
          .from('follows')
          .select('*', { count: 'exact', head: true })
          .eq('follower_id', viewerId)
          .eq('followed_id', user.id)
        : { count: 0, error: null },
    ])

    const error = followedResult.error ?? followersResult.error ?? reviewsResult.error ?? likesResult.error ?? viewerResult.error
    if (error) throw error

    return res.json({
      user: publicProfile(user, await getAvatarUrl(user.id)),
      followingCount: followedResult.count ?? 0,
      followerCount: followersResult.count ?? 0,
      reviewCount: reviewsResult.count ?? 0,
      likeCount: likesResult.count ?? 0,
      followed: (viewerResult.count ?? 0) > 0,
      isSelf: user.id === viewerId,
    })
  } catch (error) { return res.status(500).json({ error: 'User data failed to load.' })}
}

function findUserId(username) {
  return supabase.from('users').select('id').eq('username', username).maybeSingle()
}

async function findFollowTarget(req, res, next) {
  try {
    const { data: user, error } = await findUserId(req.params.username)
    if (error) throw error
    if (!user) return res.status(404).json({ error: 'User not found.' })
    res.locals.followedUserId = user.id
  } catch {
    return res.status(500).json({ error: 'User data failed to load.' })
  }
  next()
}

function listFollowProfiles(ownerColumn, profileColumn) {
  return async (req, res) => {
    const { page, limit, offset, error: paginationError } = parsePagination(req.query)
    if (paginationError) return res.status(400).json({ error: paginationError })

    try {
      const { data: user, error: userError } = await findUserId(req.params.username)

      if (userError) throw userError
      if (!user) return res.status(404).json({ error: 'User not found.' })

      // Supabase ranges include both endpoints. The extra row indicates another page.
      const { data: follows, error: followsError } = await supabase
        .from('follows')
        .select(`profile:users!${profileColumn}!inner(id, ${publicProfileColumns})`)
        .eq(ownerColumn, user.id)
        .order(profileColumn)
        .range(offset, offset + limit)

      if (followsError) throw followsError

      const pageFollows = follows.slice(0, limit)
      const avatarUrls = await getAvatarUrls(pageFollows.map(({ profile }) => profile.id))

      return res.json({
        users: pageFollows.map(({ profile }) => publicProfile(profile, avatarUrls.get(profile.id) ?? null)),
        page,
        hasMore: follows.length > limit,
      })
    } catch { return res.status(500).json({ error: 'List failed to load.' }) }
  }
}

router.post('/', auth, async (req, res) => {
  const { username, displayName } = req.body ?? {}

  if (typeof username !== 'string' || !username.trim() ||
      typeof displayName !== 'string' || !displayName.trim()) {
    return res.status(400).json({ error: 'username and displayName must be non-empty strings.' })
  }

  if (username.toLowerCase() === 'me') {
    return res.status(400).json({ error: 'That username is reserved.' })
  }

  try {
    const { error } = await supabase
      .from('users')
      .insert({ id: res.locals.user.id, username, display_name: displayName })

    if (error) throw error
  } catch (error) { return res.status(500).json({ error: 'User failed to be created.' }) }

  return res.status(201).json({ message: 'User created successfully.' })
})

// Must be registered before '/:username' so "me" isn't treated as a username.
router.get('/me', auth, (_req, res) => {
  res.set('Cache-Control', 'no-store')
  return sendProfile(res, 'id', res.locals.user.id)
})

router.patch('/me', auth, async (req, res) => {
  const { username, displayName } = req.body ?? {}

  if (typeof username !== 'string' || !username.trim() ||
      typeof displayName !== 'string' || !displayName.trim()) {
    return res.status(400).json({ error: 'username and displayName must be non-empty strings.' })
  }

  const newUsername = username.trim()

  try {
    const { data: current, error: currentError } = await supabase
      .from('users')
      .select('username')
      .eq('id', res.locals.user.id)
      .maybeSingle()

    if (currentError) throw currentError
    if (!current) return res.status(404).json({ error: 'User not found.' })

    if (newUsername !== current.username) {
      if (!/^[A-Za-z0-9_]{3,20}$/.test(newUsername)) {
        return res.status(400).json({ error: 'Usernames must be 3-20 letters, numbers, or underscores.' })
      }

      const { data: owner, error: ownerError } = await findUserId(newUsername)
      if (ownerError) throw ownerError
      if (owner) return res.status(409).json({ error: 'That username is taken.' })
    }

    const { data: user, error } = await supabase
      .from('users')
      .update({ username: newUsername, display_name: displayName.trim() })
      .eq('id', res.locals.user.id)
      .select(publicProfileColumns)
      .single()

    if (error?.code === '23505') return res.status(409).json({ error: 'That username is taken.' })
    if (error) throw error

    return res.json({ user: publicProfile(user, await getAvatarUrl(res.locals.user.id)) })
  } catch { return res.status(500).json({ error: 'Profile failed to update.' }) }
})

const parseAvatar = express.raw({ type: ['image/jpeg', 'image/png', 'image/webp'], limit: MAX_AVATAR_BYTES })

function readAvatar(req, res, next) {
  parseAvatar(req, res, (error) => {
    if (!error) return next()
    if (error.type === 'entity.too.large') {
      return res.status(413).json({ error: 'Profile pictures must be 5 MB or smaller.' })
    }
    return res.status(400).json({ error: 'The image could not be read.' })
  })
}

router.put('/me/avatar', auth, readAvatar, async (req, res) => {
  const contentType = Buffer.isBuffer(req.body) ? detectImageType(req.body) : null
  if (!contentType) {
    return res.status(415).json({ error: 'Profile pictures must be a JPEG, PNG, or WebP image.' })
  }

  try {
    await uploadAvatar(res.locals.user.id, req.body, contentType)
    return res.json({ avatarUrl: await getAvatarUrl(res.locals.user.id) })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ error: 'Profile picture failed to upload.' })
  }
})

router.get('/:username', optionalReviewAuth, (req, res) => sendProfile(res, 'username', String(req.params.username)))

router.get('/:username/followers', listFollowProfiles('followed_id', 'follower_id'))
router.get('/:username/following', listFollowProfiles('follower_id', 'followed_id'))

router.route('/:username/follow')
  .get((req, res, next) => {
    res.set('Cache-Control', 'no-store')
    if (req.headers.authorization === undefined) return res.json(false)
    return auth(req, res, next)
  }, findFollowTarget, async (_req, res) => {
    try {
      const { data: follow, error } = await supabase
        .from('follows')
        .select('follower_id')
        .eq('follower_id', res.locals.user.id)
        .eq('followed_id', res.locals.followedUserId)
        .maybeSingle()

      if (error) throw error
      return res.json(Boolean(follow))
    } catch (error) {
      return res.status(500).json({ error: 'Follow status failed to load.' })
    }
  })
  .put(auth, findFollowTarget, async (_req, res) => {
    try {
      const { error } = await supabase.from('follows').upsert({
        follower_id: res.locals.user.id,
        followed_id: res.locals.followedUserId,
      }, { onConflict: 'follower_id,followed_id', ignoreDuplicates: true })

      if (error) throw error
      return res.status(204).end()
    } catch (error) {
      return res.status(500).json({ error: 'Follow failed.' })
    }
  })
  .delete(auth, findFollowTarget, async (_req, res) => {
    try {
      const { error } = await supabase
        .from('follows')
        .delete()
        .eq('follower_id', res.locals.user.id)
        .eq('followed_id', res.locals.followedUserId)

      if (error) throw error

      return res.status(204).end()
    } catch (error) {
      return res.status(500).json({ error: 'Unfollow failed.' })
    }
  })

router.get('/:username/favorites', async (req, res) => {
  try {
    const { data: user, error: userError } = await findUserId(req.params.username)
    if (userError) throw userError
    if (!user) return res.status(404).json({ error: 'User not found.' })

    const { data: reviews, error } = await supabase
      .from('reviews')
      .select('movie_id, likes!inner(user_id)')
      .eq('user_id', user.id)
      .eq('likes.user_id', user.id)
      .order('id', { ascending: false })
      .limit(100)

    if (error) throw error

    const movieIds = [...new Set(reviews.map((review) => review.movie_id))].slice(0, FAVORITE_FILMS)
    const movies = await Promise.all(movieIds.map(fetchReviewMovie))

    return res.json({ films: movies.filter(Boolean) })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ error: 'Favorite films failed to load.' })
  }
})

router.get('/:username/reviews', optionalReviewAuth, async (req, res) => {
  const pagination = parsePagination(req.query)
  if (pagination.error) return res.status(400).json({ error: pagination.error })

  try {
    const { data: user, error: userError } = await findUserId(req.params.username)
    if (userError) throw userError
    if (!user) return res.status(404).json({ error: 'User not found.' })

    return await sendReviewPage(res, 'user_id', user.id, pagination)
  } catch {
    return res.status(500).json({ error: 'Reviews failed to load.' })
  }
})

export default router
