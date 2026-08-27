export default defineEventHandler(async () => {
  const db  = getDb()
  const row = db.select().from(portfolioSection).get()
  if (!row) return { headingMain: '', headingItalic: '' }
  return row
})
