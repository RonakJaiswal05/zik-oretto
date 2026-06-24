import { eq, asc } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  const type = getQuery(event).type as string | undefined
  const db   = getDb()

  return db
    .select()
    .from(categories)
    .where(
      type === 'clothing' || type === 'furniture'
        ? eq(categories.type, type)
        : undefined
    )
    .orderBy(asc(categories.displayOrder), asc(categories.name))
    .all()
})
