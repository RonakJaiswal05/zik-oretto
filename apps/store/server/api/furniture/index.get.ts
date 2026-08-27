import { eq, desc, and, like } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  const { category, search } = getQuery(event) as Record<string, string>
  const db = getDb()

  const conditions = [eq(furnitureProducts.status, 'published')]
  if (category) conditions.push(eq(furnitureProducts.categoryId, Number(category)))
  if (search)   conditions.push(like(furnitureProducts.name, `%${search}%`))

  const rows = db
    .select({
      id:                   furnitureProducts.id,
      slug:                 furnitureProducts.slug,
      name:                 furnitureProducts.name,
      collectionLabel:      furnitureProducts.collectionLabel,
      material:             furnitureProducts.material,
      listingImage:         furnitureProducts.listingImage,
      listingLifestyleImage: furnitureProducts.listingLifestyleImage,
      mainImage:            furnitureProducts.mainImage,
      heroImage:            furnitureProducts.heroImage,
      categoryId:           furnitureProducts.categoryId,
      categoryName:         categories.name,
      updatedAt:            furnitureProducts.updatedAt,
    })
    .from(furnitureProducts)
    .leftJoin(categories, eq(furnitureProducts.categoryId, categories.id))
    .where(and(...conditions))
    .orderBy(desc(furnitureProducts.updatedAt))
    .all()

  return rows
})
