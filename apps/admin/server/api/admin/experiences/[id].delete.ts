import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const id = Number(getRouterParam(event, 'id'))
  const db = getDb()
  db.delete(experiences).where(eq(experiences.id, id)).run()
  return { ok: true }
})
