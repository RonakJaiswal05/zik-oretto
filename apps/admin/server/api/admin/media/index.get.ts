import { desc } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const db   = getDb()
  const rows = db.select().from(media).orderBy(desc(media.uploadedAt)).all()
  return rows
})
