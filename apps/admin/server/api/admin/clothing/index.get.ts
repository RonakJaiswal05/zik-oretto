import { desc, eq, like, and } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)

  const { search, status } = getQuery(event) as Record<string, string>
  const db = getDb()

  const conditions = []
  if (search)                                   conditions.push(like(clothingProducts.name, `%${search}%`))
  if (status === 'draft' || status === 'published') conditions.push(eq(clothingProducts.status, status as 'draft' | 'published'))

  const rows = db
    .select({
      id:              clothingProducts.id,
      slug:            clothingProducts.slug,
      status:          clothingProducts.status,
      name:            clothingProducts.name,
      collectionLabel: clothingProducts.collectionLabel,
      updatedAt:       clothingProducts.updatedAt,
      categoryId:      clothingProducts.categoryId,
      categoryName:    categories.name,
      mainImage:       clothingProducts.mainImage,
    })
    .from(clothingProducts)
    .leftJoin(categories, eq(clothingProducts.categoryId, categories.id))
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(clothingProducts.updatedAt))
    .all()

  return rows
})
