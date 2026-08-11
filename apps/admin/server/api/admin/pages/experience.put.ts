import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const b  = await readBody(event)
  const db = getDb()
  const payload = {
    headingMain:   b.headingMain   ?? null,
    headingItalic: b.headingItalic ?? null,
    description:   b.description   ?? null,
  }
  db.insert(experiencePage)
    .values({ id: 1, ...payload })
    .onConflictDoUpdate({ target: experiencePage.id, set: payload })
    .run()
  return db.select().from(experiencePage).get()
})
