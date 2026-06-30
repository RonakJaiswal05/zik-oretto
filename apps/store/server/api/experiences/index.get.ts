import { asc } from 'drizzle-orm'
import { resolveHotspots } from '../../utils/resolveHotspots'

export default defineEventHandler(async () => {
  const db   = getDb()
  const rows = db.select().from(experiences).orderBy(asc(experiences.displayOrder)).all()
  return Promise.all(rows.map(async r => ({
    ...r,
    hotspots: await resolveHotspots(JSON.parse(r.hotspots)),
  })))
})
