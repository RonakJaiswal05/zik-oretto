import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)

  const id = Number(getRouterParam(event, 'id'))
  if (!id) throw createError({ statusCode: 400, message: 'Invalid id' })

  const db = getDb()

  const existing = db.select().from(categories).where(eq(categories.id, id)).get()
  if (!existing) throw createError({ statusCode: 404, message: 'Category not found' })

  db.delete(categories).where(eq(categories.id, id)).run()

  return { ok: true }
})
