export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const db  = getDb()
  const row = db.select().from(homepageHero).get()
  if (!row) throw createError({ statusCode: 404, message: 'Not found' })
  return { ...row, slides: JSON.parse(row.slides) }
})
