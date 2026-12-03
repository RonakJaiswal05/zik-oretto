import { promises as fs } from 'fs'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)

  const { filename, b2Key, b2Url, size, mimeType } = await readBody(event) as {
    filename: string
    b2Key:    string
    b2Url:    string
    size:     number
    mimeType: string
  }

  if (!filename || !b2Key || !b2Url || !size || !mimeType) {
    throw createError({ statusCode: 400, message: 'All fields are required' })
  }

  let url = b2Url
  if (localMedia()) {
    // The file must already be on disk; the public URL is decided here, not by the browser
    const stat = await fs.stat(localMediaPath(b2Key)).catch(() => null)
    if (!stat) throw createError({ statusCode: 400, message: 'Uploaded file not found' })
    url = mediaPublicUrl(b2Key)
  }

  const db  = getDb()
  const row = db.insert(media).values({ filename, b2Key, b2Url: url, size, mimeType }).returning().get()
  return row
})
