import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const menu = getRouterParam(event, 'menu')!
  const db   = getDb()
  const row  = db.select().from(navMenus).where(eq(navMenus.menu, menu)).get()
  if (!row) return { menu, sections: [], featuredImage: null, featuredTag: null, featuredTitle: null, featuredHref: null }
  return { ...row, sections: JSON.parse(row.sections) }
})
