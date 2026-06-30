import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const id = Number(getRouterParam(event, 'id'))
  const b  = await readBody(event)
  const db = getDb()

  db.update(experiences).set({
    slug:         b.slug         ?? undefined,
    title:        b.title        ?? undefined,
    category:     b.category     ?? undefined,
    subtitle:     b.subtitle     ?? undefined,
    image:        b.image        ?? undefined,
    hotspots:     JSON.stringify(b.hotspots ?? []),
  }).where(eq(experiences.id, id)).run()

  const row = db.select().from(experiences).where(eq(experiences.id, id)).get()
  if (!row) throw createError({ statusCode: 404, message: 'Not found' })
  return { ...row, hotspots: JSON.parse(row.hotspots) }
})
