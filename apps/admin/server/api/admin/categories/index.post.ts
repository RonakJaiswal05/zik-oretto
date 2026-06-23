export default defineEventHandler(async (event) => {
  await useAuthGuard(event)

  const body = await readBody(event)
  const { name, slug, type, description, displayOrder } = body ?? {}

  if (!name?.trim())  throw createError({ statusCode: 400, message: 'Name is required' })
  if (!slug?.trim())  throw createError({ statusCode: 400, message: 'Slug is required' })
  if (!type)          throw createError({ statusCode: 400, message: 'Type is required' })
  if (type !== 'clothing' && type !== 'furniture') {
    throw createError({ statusCode: 400, message: 'Type must be clothing or furniture' })
  }

  const db = getDb()

  try {
    const row = db
      .insert(categories)
      .values({
        name:         name.trim(),
        slug:         slug.trim().toLowerCase(),
        type,
        description:  description?.trim() || null,
        displayOrder: displayOrder ?? 0,
      })
      .returning()
      .get()

    return row
  } catch (e: any) {
    if (e?.message?.includes('UNIQUE')) {
      throw createError({ statusCode: 409, message: `Slug "${slug}" is already in use` })
    }
    throw createError({ statusCode: 500, message: 'Failed to create category' })
  }
})
