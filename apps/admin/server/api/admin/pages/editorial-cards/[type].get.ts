import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const type = getRouterParam(event, 'type')!
  const db   = getDb()
  const row  = db.select().from(editorialCards).where(eq(editorialCards.type, type)).get()
  if (!row) return { type, image: null, headingPlain: null, headingItalic: null, body: null, cta: null, href: null }
  return row
})
