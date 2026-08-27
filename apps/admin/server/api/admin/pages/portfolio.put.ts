export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const b   = await readBody(event)
  const db  = getDb()
  const payload = {
    headingMain:   b.headingMain   ?? '',
    headingItalic: b.headingItalic ?? '',
  }
  db.insert(portfolioSection)
    .values({ id: 1, ...payload })
    .onConflictDoUpdate({ target: portfolioSection.id, set: payload })
    .run()
  return db.select().from(portfolioSection).get()
})
