import { eq } from 'drizzle-orm'
import { resolveHotspots } from '../../utils/resolveHotspots'

export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')!
  const db   = getDb()
  const row  = db.select().from(experiences).where(eq(experiences.slug, slug)).get()
  if (!row) throw createError({ statusCode: 404, message: 'Not found' })
  return { ...row, hotspots: await resolveHotspots(JSON.parse(row.hotspots)) }
})
