import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)

  const id = Number(getRouterParam(event, 'id'))
  if (!id) throw createError({ statusCode: 400, message: 'Invalid id' })

  const db = getDb()
  const existing = db.select({ id: clothingProducts.id }).from(clothingProducts).where(eq(clothingProducts.id, id)).get()
  if (!existing) throw createError({ statusCode: 404, message: 'Product not found' })

  db.delete(clothingProducts).where(eq(clothingProducts.id, id)).run()
  return { ok: true }
})
