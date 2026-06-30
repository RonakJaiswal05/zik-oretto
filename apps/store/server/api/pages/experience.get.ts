export default defineEventHandler(async () => {
  const db  = getDb()
  const row = db.select().from(experiencePage).get()
  if (!row) throw createError({ statusCode: 404, message: 'Not found' })
  return row
})
