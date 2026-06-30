import { sql } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const b  = await readBody(event)
  const db = getDb()

  const maxOrder = db.select({ m: sql<number>`MAX(display_order)` }).from(experiences).get()
  const nextOrder = (maxOrder?.m ?? -1) + 1

  const slug = b.slug || b.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

  const result = db.insert(experiences).values({
    slug,
    title:        b.title        ?? '',
    category:     b.category     ?? '',
    subtitle:     b.subtitle     ?? '',
    image:        b.image        ?? '',
    hotspots:     JSON.stringify(b.hotspots ?? []),
    displayOrder: nextOrder,
  }).returning().get()

  return { ...result, hotspots: JSON.parse(result.hotspots) }
})
