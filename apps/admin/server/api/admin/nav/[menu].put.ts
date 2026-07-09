import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const menu = getRouterParam(event, 'menu')!
  if (!['clothing', 'furniture'].includes(menu)) throw createError({ statusCode: 400, message: 'Invalid menu' })
  const body = await readBody(event)
  const db   = getDb()

  const existing = db.select().from(navMenus).where(eq(navMenus.menu, menu)).get()
  const payload  = {
    menu,
    sections:      JSON.stringify(body.sections ?? []),
    featuredImage: body.featuredImage ?? null,
    featuredTag:   body.featuredTag   ?? null,
    featuredTitle: body.featuredTitle ?? null,
    featuredHref:  body.featuredHref  ?? null,
  }

  if (existing) {
    db.update(navMenus).set(payload).where(eq(navMenus.menu, menu)).run()
  } else {
    db.insert(navMenus).values(payload).run()
  }

  return { ok: true }
})
