export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const db  = getDb()
  const row = db.select().from(homepageHero).get()
  if (!row) return { slides: [] }
  return { ...row, slides: JSON.parse(row.slides) }
})
