import { desc, eq, like, and } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)

  const { search, status } = getQuery(event) as Record<string, string>
  const db = getDb()

  const conditions = []
  if (search)                                       conditions.push(like(furnitureProducts.name, `%${search}%`))
  if (status === 'draft' || status === 'published') conditions.push(eq(furnitureProducts.status, status as 'draft' | 'published'))

  const rows = db
    .select({
      id:              furnitureProducts.id,
      slug:            furnitureProducts.slug,
      status:          furnitureProducts.status,
      name:            furnitureProducts.name,
      collectionLabel: furnitureProducts.collectionLabel,
      updatedAt:       furnitureProducts.updatedAt,
      material:        furnitureProducts.material,
      categoryId:      furnitureProducts.categoryId,
      categoryName:    categories.name,
      mainImage:       furnitureProducts.mainImage,
    })
    .from(furnitureProducts)
    .leftJoin(categories, eq(furnitureProducts.categoryId, categories.id))
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(furnitureProducts.updatedAt))
    .all()

  return rows
})
