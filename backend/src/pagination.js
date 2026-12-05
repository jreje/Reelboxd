export function parsePagination(query) {
  const { page: pageParam = '1' } = query
  if (typeof pageParam !== 'string' || !/^\d+$/.test(pageParam)) {
    return { error: 'page must be a positive integer.' }
  }

  const page = Number(pageParam)
  const limit = 10
  const offset = (page - 1) * limit
  if (page < 1 || !Number.isSafeInteger(offset + limit)) {
    return { error: 'page is out of range.' }
  }

  return { page, limit, offset }
}
