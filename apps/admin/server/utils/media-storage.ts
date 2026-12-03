import { createHmac, timingSafeEqual } from 'crypto'
import { promises as fs } from 'fs'
import { join, resolve, sep } from 'path'

// Media is stored on the server's disk when MEDIA_DIR is set (production VPS),
// otherwise in Backblaze B2 as before.

// Only images and videos may be uploaded: files under MEDIA_DIR are served from the
// store's own domain, so HTML, SVG and scripts must never land there.
const ALLOWED_TYPES = new Set([
  'image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif',
  'video/mp4', 'video/webm', 'video/quicktime',
])

const KEY_PATTERN = /^uploads\/\d{4}\/\d{2}\/[a-f0-9]{12}-[a-z0-9._-]+$/

export function localMedia() {
  const config = useRuntimeConfig()
  if (!config.mediaDir) return null
  return {
    dir:       resolve(config.mediaDir),
    publicUrl: String(config.mediaPublicUrl || '/media').replace(/\/$/, ''),
  }
}

export function assertAllowedType(mimeType: string) {
  if (localMedia() && !ALLOWED_TYPES.has(mimeType)) {
    throw createError({ statusCode: 415, message: 'Only JPG, PNG, WebP, GIF, AVIF images and MP4, WebM, MOV videos can be uploaded.' })
  }
}

export function mediaPublicUrl(key: string): string {
  const local = localMedia()
  return local ? `${local.publicUrl}/${key}` : b2PublicUrl(key)
}

export function localMediaPath(key: string): string {
  const local = localMedia()
  if (!local) throw createError({ statusCode: 404, message: 'Local media storage is not enabled' })
  if (!KEY_PATTERN.test(key)) throw createError({ statusCode: 400, message: 'Invalid media key' })
  const path = resolve(join(local.dir, key))
  if (!path.startsWith(local.dir + sep)) throw createError({ statusCode: 400, message: 'Invalid media key' })
  return path
}

function uploadSignature(key: string, size: number, mimeType: string, expires: number) {
  const secret = useRuntimeConfig().jwtSecret
  return createHmac('sha256', secret).update(`${key}\n${size}\n${mimeType}\n${expires}`).digest('hex')
}

// Same-origin upload URL that stands in for a B2 presigned PUT URL.
export function signedUploadUrl(key: string, size: number, mimeType: string): string {
  const expires = Date.now() + 15 * 60 * 1000
  const sig = uploadSignature(key, size, mimeType, expires)
  const q = new URLSearchParams({ key, size: String(size), type: mimeType, expires: String(expires), sig })
  return `/api/admin/media/upload?${q}`
}

export function verifyUploadSignature(key: string, size: number, mimeType: string, expires: number, sig: string) {
  if (!key || !size || !mimeType || !expires || !sig) return false
  if (Date.now() > expires) return false
  const expected = Buffer.from(uploadSignature(key, size, mimeType, expires), 'hex')
  const given    = Buffer.from(sig, 'hex')
  return given.length === expected.length && timingSafeEqual(given, expected)
}

export async function deleteMediaFile(key: string) {
  if (!localMedia()) return b2Delete(key)
  await fs.rm(localMediaPath(key), { force: true })
}
