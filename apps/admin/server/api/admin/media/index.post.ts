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

  const db  = getDb()
  const row = db.insert(media).values({ filename, b2Key, b2Url, size, mimeType }).returning().get()
  return row
})
