import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const type = getRouterParam(event, 'type')
  if (!['clothing', 'furniture'].includes(type!)) throw createError({ statusCode: 400, message: 'Invalid type' })
  const db  = getDb()
  const row = db.select().from(collectionPanels).where(eq(collectionPanels.type, type!)).get()
  if (!row) return { type, image: null, headingMain: null, headingItalic: null, buttonLabel: null, href: null, bannerImage: null, heroVideo: null }
  return row
})
