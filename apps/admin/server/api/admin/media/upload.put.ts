import { createWriteStream, promises as fs } from 'fs'
import { dirname } from 'path'
import { pipeline } from 'stream/promises'

// Receives the file body for a URL issued by /api/admin/media/presign when media is stored locally.
export default defineEventHandler(async (event) => {
  await useAuthGuard(event)

  const q       = getQuery(event) as Record<string, string>
  const size    = Number(q.size)
  const expires = Number(q.expires)
  if (!verifyUploadSignature(q.key, size, q.type, expires, q.sig)) {
    throw createError({ statusCode: 403, message: 'Upload link is invalid or has expired' })
  }
  if (Number(getRequestHeader(event, 'content-length')) !== size) {
    throw createError({ statusCode: 400, message: 'File size does not match' })
  }

  const path = localMediaPath(q.key)
  const tmp  = `${path}.part`
  await fs.mkdir(dirname(path), { recursive: true })

  try {
    await pipeline(event.node.req, createWriteStream(tmp, { flags: 'wx' }))
    const { size: written } = await fs.stat(tmp)
    if (written !== size) throw createError({ statusCode: 400, message: 'Upload was incomplete' })
    await fs.rename(tmp, path)
  } catch (e) {
    await fs.rm(tmp, { force: true })
    throw e
  }

  return { ok: true }
})
