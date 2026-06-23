import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)

  const id   = Number(getRouterParam(event, 'id'))
  if (!id)   throw createError({ statusCode: 400, message: 'Invalid id' })

  const body = await readBody(event)
  const { name, slug, type, description, displayOrder } = body ?? {}

  if (!name?.trim()) throw createError({ statusCode: 400, message: 'Name is required' })
  if (!slug?.trim()) throw createError({ statusCode: 400, message: 'Slug is required' })
  if (type !== 'clothing' && type !== 'furniture') {
    throw createError({ statusCode: 400, message: 'Type must be clothing or furniture' })
  }

  const db = getDb()

  const existing = db.select().from(categories).where(eq(categories.id, id)).get()
  if (!existing) throw createError({ statusCode: 404, message: 'Category not found' })

  try {
    const row = db
      .update(categories)
      .set({
        name:         name.trim(),
        slug:         slug.trim().toLowerCase(),
        type,
        description:  description?.trim() || null,
        displayOrder: displayOrder ?? existing.displayOrder,
      })
      .where(eq(categories.id, id))
      .returning()
      .get()

    return row
  } catch (e: any) {
    if (e?.message?.includes('UNIQUE')) {
      throw createError({ statusCode: 409, message: `Slug "${slug}" is already in use` })
    }
    throw createError({ statusCode: 500, message: 'Failed to update category' })
  }
})
