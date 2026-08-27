export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const db  = getDb()
  const row = db.select().from(portfolioSection).get()
  if (!row) return { headingMain: '', headingItalic: '' }
  return row
})
