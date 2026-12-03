import { randomBytes } from 'crypto'
import { extname } from 'path'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)

  const { filename, mimeType, size } = await readBody(event) as {
    filename: string
    mimeType: string
    size:     number
  }

  if (!filename || !mimeType || !size) {
    throw createError({ statusCode: 400, message: 'filename, mimeType, and size are required' })
  }
  assertAllowedType(mimeType)

  const ext       = extname(filename).toLowerCase() || '.bin'
  const safe      = filename.replace(/[^a-z0-9.\-_]/gi, '_').toLowerCase()
  const rand      = randomBytes(6).toString('hex')
  const now       = new Date()
  const yyyy      = now.getUTCFullYear()
  const mm        = String(now.getUTCMonth() + 1).padStart(2, '0')
  const key       = `uploads/${yyyy}/${mm}/${rand}-${safe}`
  const publicUrl = mediaPublicUrl(key)

  const presignedUrl = localMedia()
    ? signedUploadUrl(key, size, mimeType)
    : await b2PresignPut(key, mimeType, size)

  return { presignedUrl, key, publicUrl }
})
