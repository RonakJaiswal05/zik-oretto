import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const menu = getRouterParam(event, 'menu')
  if (!['clothing', 'furniture'].includes(menu!)) {
    throw createError({ statusCode: 400, message: 'Invalid menu' })
  }
  const db  = getDb()
  const row = db.select().from(navMenus).where(eq(navMenus.menu, menu!)).get()
  if (!row) throw createError({ statusCode: 404, message: 'Not found' })
  return { ...row, sections: JSON.parse(row.sections) }
})
