import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const type = getRouterParam(event, 'type')!
  const db   = getDb()
  const row  = db.select().from(editorialCards).where(eq(editorialCards.type, type)).get()
  if (!row) throw createError({ statusCode: 404, message: 'Not found' })
  return row
})
