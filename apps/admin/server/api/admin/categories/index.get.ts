import { asc, eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)

  const db   = getDb()
  const type = getQuery(event).type as string | undefined

  const rows = db
    .select()
    .from(categories)
    .where(
      type === 'clothing' || type === 'furniture'
        ? eq(categories.type, type)
        : undefined
    )
    .orderBy(asc(categories.displayOrder), asc(categories.name))
    .all()

  return rows
})
