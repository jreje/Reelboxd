import { scheduleTmdbRequest } from './middleware/limiter.js'

const TMDB_BASE_URL = 'https://api.themoviedb.org'
const TMDB_TIMEOUT_MS = 5000

export class TmdbHttpError extends Error {
  constructor(response) {
    super(`TMDB returned HTTP ${response.status}`)
    this.name = 'TmdbHttpError'
    this.status = response.status
    this.retryAfter = response.headers.get('retry-after')
  }
}

export async function fetchTmdb(path, params = {}) {
  const token = process.env.TMDB_READ_ACCESS_TOKEN?.trim()
  if (!token) {
    throw new Error('Missing TMDB_READ_ACCESS_TOKEN.')
  }

  if (!path.startsWith('/')) {
    throw new TypeError('TMDB endpoint paths must start with /.')
  }

  const url = new URL(TMDB_BASE_URL)
  url.pathname = `/3${path}`
  url.search = new URLSearchParams(params).toString()

  const response = await scheduleTmdbRequest(() => fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
    signal: AbortSignal.timeout(TMDB_TIMEOUT_MS),
  }))

  if (!response.ok) {
    await response.body?.cancel().catch(() => {})
    throw new TmdbHttpError(response)
  }

  return response.json()
}
