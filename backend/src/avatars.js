import { supabase } from './supabase.js'

const BUCKET = 'profile_pictures'
const SIGNED_URL_SECONDS = 60 * 60

export const MAX_AVATAR_BYTES = 5 * 1024 * 1024

const avatarPath = (userId) => `${userId}/avatar`

export function detectImageType(buffer) {
  if (buffer.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return 'image/jpeg'
  if (buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'image/png'
  if (buffer.toString('latin1', 0, 4) === 'RIFF' && buffer.toString('latin1', 8, 12) === 'WEBP') return 'image/webp'
  return null
}

export async function getAvatarUrls(userIds) {
  if (userIds.length === 0) return new Map()

  const { data, error } = await supabase.storage
    .from(BUCKET)
    .createSignedUrls(userIds.map(avatarPath), SIGNED_URL_SECONDS)

  if (error) {
    console.error(error)
    return new Map()
  }

  return new Map(userIds.map((userId) => {
    const match = data.find((item) => item.path === avatarPath(userId))
    return [userId, match?.error ? null : match?.signedUrl ?? null]
  }))
}

export async function getAvatarUrl(userId) {
  const urls = await getAvatarUrls([userId])
  return urls.get(userId) ?? null
}

export async function uploadAvatar(userId, buffer, contentType) {
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(avatarPath(userId), buffer, { contentType, upsert: true })

  if (error) throw error
}
