import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const menu = getRouterParam(event, 'menu')
  if (!['clothing', 'furniture'].includes(menu!)) {
    throw createError({ statusCode: 400, message: 'Invalid menu' })
  }
  const b = await readBody(event)
  const db = getDb()
  db.update(navMenus)
    .set({
      sections:      JSON.stringify(b.sections ?? []),
      featuredImage: b.featuredImage ?? null,
      featuredTag:   b.featuredTag   ?? null,
      featuredTitle: b.featuredTitle ?? null,
      featuredHref:  b.featuredHref  ?? null,
    })
    .where(eq(navMenus.menu, menu!))
    .run()

  const row = db.query.navMenus.findFirst({ where: (t, { eq }) => eq(t.menu, menu!) })
  return { ...row!, sections: JSON.parse(row!.sections) }
})
