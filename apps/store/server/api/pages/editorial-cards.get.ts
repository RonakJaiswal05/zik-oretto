import { eq } from 'drizzle-orm'

export default defineEventHandler(async () => {
  const db = getDb()
  const clothing  = db.select().from(editorialCards).where(eq(editorialCards.type, 'clothing')).get()
  const furniture = db.select().from(editorialCards).where(eq(editorialCards.type, 'furniture')).get()
  return { clothing, furniture }
})
