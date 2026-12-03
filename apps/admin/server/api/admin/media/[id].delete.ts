import { eq, or, like } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)

  const id = Number(getRouterParam(event, 'id'))
  if (!id) throw createError({ statusCode: 400, message: 'Invalid id' })

  const db  = getDb()
  const row = db.select().from(media).where(eq(media.id, id)).get()
  if (!row) throw createError({ statusCode: 404, message: 'File not found' })

  // Check if URL is referenced in any product image field
  const url = row.b2Url
  const usedInClothing = db.select({ id: clothingProducts.id, name: clothingProducts.name })
    .from(clothingProducts)
    .where(or(
      like(clothingProducts.heroImage,      `%${url}%`),
      like(clothingProducts.mainImage,      `%${url}%`),
      like(clothingProducts.editorialImage, `%${url}%`),
      like(clothingProducts.craftImage,     `%${url}%`),
      like(clothingProducts.photoGallery,   `%${url}%`),
      like(clothingProducts.materialGallery, `%${url}%`),
    )).all()

  const usedInFurniture = db.select({ id: furnitureProducts.id, name: furnitureProducts.name })
    .from(furnitureProducts)
    .where(or(
      like(furnitureProducts.heroImage,       `%${url}%`),
      like(furnitureProducts.mainImage,       `%${url}%`),
      like(furnitureProducts.editorialImage,  `%${url}%`),
      like(furnitureProducts.craftImage,      `%${url}%`),
      like(furnitureProducts.photoGallery,    `%${url}%`),
      like(furnitureProducts.materialGallery, `%${url}%`),
    )).all()

  const inUse = [...usedInClothing, ...usedInFurniture]
  if (inUse.length > 0) {
    const names = inUse.map(p => p.name).join(', ')
    throw createError({ statusCode: 409, message: `File is used in: ${names}` })
  }

  // Delete the file (server disk or B2) then the DB row
  await deleteMediaFile(row.b2Key)
  db.delete(media).where(eq(media.id, id)).run()

  return { ok: true }
})
