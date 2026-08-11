import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const type = getRouterParam(event, 'type')!
  const b    = await readBody(event)
  const db   = getDb()
  const payload = {
    image:         b.image         ?? null,
    headingPlain:  b.headingPlain  ?? null,
    headingItalic: b.headingItalic ?? null,
    body:          b.body          ?? null,
    cta:           b.cta           ?? null,
    href:          b.href          ?? null,
  }
  db.insert(editorialCards)
    .values({ type, ...payload })
    .onConflictDoUpdate({ target: editorialCards.type, set: payload })
    .run()
  return db.select().from(editorialCards).where(eq(editorialCards.type, type)).get()
})
