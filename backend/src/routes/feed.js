import { Router } from 'express'
import { getAvatarUrls } from '../avatars.js'
import { parsePagination } from '../pagination.js'
import { fetchReviewMovie, optionalReviewAuth } from '../review-list.js'
import { supabase } from '../supabase.js'

const router = Router()
const PAGE_SIZE = 10
const RECENT_FILMS = 8
const BATCH_SIZE = 1000
const WEEK_MS = 7 * 24 * 60 * 60 * 1000
const TOP_REVIEWERS = 5

async function loadFollowedIds(userId) {
  const { data, error } = await supabase
    .from('follows')
    .select('followed_id')
    .eq('follower_id', userId)

  if (error) throw error
  return data.map((row) => row.followed_id)
}

async function countLikes(reviewId) {
  const { count, error } = await supabase
    .from('likes')
    .select('*', { count: 'exact', head: true })
    .eq('review_id', reviewId)

  if (error) throw error
  return count ?? 0
}

async function loadLikedIds(userId, reviewIds) {
  if (!userId || reviewIds.length === 0) return new Set()

  const { data, error } = await supabase
    .from('likes')
    .select('review_id')
    .eq('user_id', userId)
    .in('review_id', reviewIds)

  if (error) throw error
  return new Set(data.map((like) => like.review_id))
}

async function loadAuthors(userIds) {
  if (userIds.length === 0) return new Map()

  const [{ data, error }, avatarUrls] = await Promise.all([
    supabase.from('users').select('id, username, display_name').in('id', userIds),
    getAvatarUrls(userIds),
  ])

  if (error) throw error

  return new Map(data.map((user) => [user.id, {
    username: user.username,
    displayName: user.display_name,
    avatarUrl: avatarUrls.get(user.id) ?? null,
  }]))
}

async function findUserId(username) {
  const { data, error } = await supabase.from('users').select('id').eq('username', username).maybeSingle()

  if (error) throw error
  return data?.id ?? null
}

async function loadMovies(movieIds) {
  return new Map(await Promise.all(
    movieIds.map(async (movieId) => [movieId, await fetchReviewMovie(movieId).catch(() => null)]),
  ))
}

async function buildPosts(rows, viewerId, followedIds) {
  const reviewIds = rows.map((row) => row.id)

  const [authors, movies, likedIds, likeCounts] = await Promise.all([
    loadAuthors([...new Set(rows.map((row) => row.user_id))]),
    loadMovies([...new Set(rows.map((row) => row.movie_id))]),
    loadLikedIds(viewerId, reviewIds),
    Promise.all(reviewIds.map(countLikes)),
  ])

  const followed = new Set(followedIds)
  const posts = rows.map((row, index) => ({
    id: row.id,
    movie: movies.get(row.movie_id) ?? null,
    author: authors.has(row.user_id)
      ? { ...authors.get(row.user_id), followed: followed.has(row.user_id), isSelf: row.user_id === viewerId }
      : null,
    score: row.score,
    review: row.review,
    createdAt: row.created_at,
    liked: likedIds.has(row.id),
    likeCount: likeCounts[index],
  }))

  return posts.filter((post) => post.author)
}

async function loadPopularRows() {
  const { data, error } = await supabase
    .from('reviews')
    .select('id, user_id, movie_id, score, review, created_at, likes(count)')
    .gte('created_at', new Date(Date.now() - WEEK_MS).toISOString())
    .order('id', { ascending: false })
    .limit(BATCH_SIZE)

  if (error) throw error

  const likeTotal = (row) => row.likes[0]?.count ?? 0
  return data.sort((a, b) => likeTotal(b) - likeTotal(a) || b.id - a.id)
}

async function loadReviewedMovieIds() {
  const movieIds = new Set()

  for (let offset = 0; ; offset += BATCH_SIZE) {
    const { data, error } = await supabase
      .from('reviews')
      .select('movie_id')
      .order('id', { ascending: false })
      .range(offset, offset + BATCH_SIZE - 1)

    if (error) throw error
    for (const row of data) movieIds.add(row.movie_id)
    if (data.length < BATCH_SIZE) return [...movieIds]
  }
}

async function loadReviewerStats() {
  const stats = new Map()

  for (let offset = 0; ; offset += BATCH_SIZE) {
    const { data, error } = await supabase
      .from('reviews')
      .select('user_id, movie_id')
      .order('id', { ascending: false })
      .range(offset, offset + BATCH_SIZE - 1)

    if (error) throw error
    for (const row of data) {
      const entry = stats.get(row.user_id) ?? { movieIds: new Set(), reviewCount: 0 }
      entry.movieIds.add(row.movie_id)
      entry.reviewCount += 1
      stats.set(row.user_id, entry)
    }
    if (data.length < BATCH_SIZE) return stats
  }
}

router.get('/reviewers', optionalReviewAuth, async (req, res) => {
  const viewerId = res.locals.user?.id

  try {
    const [stats, followedIds] = await Promise.all([
      loadReviewerStats(),
      viewerId ? loadFollowedIds(viewerId) : [],
    ])

    const top = [...stats]
      .filter(([userId]) => userId !== viewerId)
      .sort(([, a], [, b]) => b.reviewCount - a.reviewCount)
      .slice(0, TOP_REVIEWERS)
    const authors = await loadAuthors(top.map(([userId]) => userId))
    const followed = new Set(followedIds)

    return res.json({
      reviewers: top
        .filter(([userId]) => authors.has(userId))
        .map(([userId, { movieIds, reviewCount }]) => ({
          ...authors.get(userId),
          filmCount: movieIds.size,
          reviewCount,
          followed: followed.has(userId),
        })),
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ error: 'Reviewers failed to load.' })
  }
})

router.get('/recent', async (_req, res) => {
  try {
    const movieIds = await loadReviewedMovieIds()
    const recentIds = movieIds.slice(0, RECENT_FILMS)
    const movies = await loadMovies(recentIds)

    return res.json({
      films: recentIds.map((movieId) => movies.get(movieId)).filter(Boolean),
      filmCount: movieIds.length,
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ error: 'Recent reviews failed to load.' })
  }
})

router.get('/popular', optionalReviewAuth, async (req, res) => {
  const { page, limit, offset, error: paginationError } = parsePagination(req.query)
  if (paginationError) return res.status(400).json({ error: paginationError })

  const viewerId = res.locals.user?.id

  try {
    const [rows, followedIds] = await Promise.all([
      loadPopularRows(),
      viewerId ? loadFollowedIds(viewerId) : [],
    ])

    return res.json({
      reviews: await buildPosts(rows.slice(offset, offset + limit), viewerId, followedIds),
      nextCursor: rows.length > offset + limit ? page + 1 : null,
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ error: 'Popular reviews failed to load.' })
  }
})

router.get('/', optionalReviewAuth, async (req, res) => {
  const { filter = 'all', before, author, likedBy, movie } = req.query
  const viewerId = res.locals.user?.id

  if (filter !== 'all' && filter !== 'following') {
    return res.status(400).json({ error: 'filter must be "all" or "following".' })
  }
  if (before !== undefined && (typeof before !== 'string' || !/^[1-9]\d{0,17}$/.test(before))) {
    return res.status(400).json({ error: 'before must be a review ID.' })
  }
  if ([author, likedBy].some((name) => name !== undefined && (typeof name !== 'string' || !name))) {
    return res.status(400).json({ error: 'author and likedBy must be usernames.' })
  }
  if (movie !== undefined && (typeof movie !== 'string' || !/^[1-9]\d{0,8}$/.test(movie))) {
    return res.status(400).json({ error: 'movie must be a movie ID.' })
  }
  if (filter === 'following' && !viewerId) {
    return res.status(401).json({ error: 'Sign in to see people you follow.' })
  }

  try {
    const authorId = author ? await findUserId(author) : null
    const likerId = likedBy ? await findUserId(likedBy) : null

    if ((author && !authorId) || (likedBy && !likerId)) {
      return res.status(404).json({ error: 'User not found.' })
    }

    const followedIds = viewerId ? await loadFollowedIds(viewerId) : []

    if (filter === 'following' && followedIds.length === 0) {
      return res.json({ reviews: [], nextCursor: null })
    }

    let query = supabase
      .from('reviews')
      .select(`id, user_id, movie_id, score, review, created_at${likerId ? ', likes!inner(user_id)' : ''}`)
      .order('id', { ascending: false })
      .limit(PAGE_SIZE + 1)

    if (authorId) query = query.eq('user_id', authorId)
    if (likerId) query = query.eq('likes.user_id', likerId)
    if (movie) query = query.eq('movie_id', movie)
    if (viewerId && !authorId && !likerId && !movie) query = query.neq('user_id', viewerId)
    if (filter === 'following') query = query.in('user_id', followedIds)
    if (before) query = query.lt('id', before)

    const { data: rows, error } = await query
    if (error) throw error

    const pageRows = rows.slice(0, PAGE_SIZE)

    return res.json({
      reviews: await buildPosts(pageRows, viewerId, followedIds),
      nextCursor: rows.length > PAGE_SIZE ? pageRows.at(-1).id : null,
    })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ error: 'The feed failed to load.' })
  }
})

export default router
