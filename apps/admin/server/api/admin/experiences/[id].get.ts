import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const id = Number(getRouterParam(event, 'id'))
  const db = getDb()
  const row = db.select().from(experiences).where(eq(experiences.id, id)).get()
  if (!row) throw createError({ statusCode: 404, message: 'Not found' })
  return { ...row, hotspots: JSON.parse(row.hotspots) }
})
