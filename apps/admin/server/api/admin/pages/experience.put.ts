import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const b  = await readBody(event)
  const db = getDb()
  db.update(experiencePage).set({
    headingMain:   b.headingMain   ?? null,
    headingItalic: b.headingItalic ?? null,
    description:   b.description   ?? null,
  }).where(eq(experiencePage.id, 1)).run()
  return db.select().from(experiencePage).get()
})
