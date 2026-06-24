import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)

  const id = Number(getRouterParam(event, 'id'))
  if (!id) throw createError({ statusCode: 400, message: 'Invalid id' })

  const db  = getDb()
  const row = db.select().from(clothingProducts).where(eq(clothingProducts.id, id)).get()
  if (!row) throw createError({ statusCode: 404, message: 'Product not found' })

  return {
    ...row,
    colours:         JSON.parse(row.colours        || '[]'),
    photoGallery:    JSON.parse(row.photoGallery   || '[]'),
    materialGallery: JSON.parse(row.materialGallery|| '[]'),
    specs:           JSON.parse(row.specs          || '[]'),
    relatedIds:      JSON.parse(row.relatedIds     || '[]'),
  }
})
