import { asc } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const db   = getDb()
  const rows = db.select().from(experiences).orderBy(asc(experiences.displayOrder)).all()
  return rows.map(r => ({ ...r, hotspots: JSON.parse(r.hotspots) }))
})
