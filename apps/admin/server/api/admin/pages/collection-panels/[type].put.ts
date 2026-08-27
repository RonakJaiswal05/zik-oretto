import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const type = getRouterParam(event, 'type')
  if (!['clothing', 'furniture'].includes(type!)) throw createError({ statusCode: 400, message: 'Invalid type' })
  const b  = await readBody(event)
  const db = getDb()
  const payload = {
    image:         b.image         ?? null,
    headingMain:   b.headingMain   ?? null,
    headingItalic: b.headingItalic ?? null,
    buttonLabel:   b.buttonLabel   ?? null,
    href:          b.href          ?? null,
    bannerImage:   b.bannerImage   ?? null,
    heroVideo:     b.heroVideo     ?? null,
  }
  db.insert(collectionPanels)
    .values({ type: type!, ...payload })
    .onConflictDoUpdate({ target: collectionPanels.type, set: payload })
    .run()
  return db.select().from(collectionPanels).where(eq(collectionPanels.type, type!)).get()
})
