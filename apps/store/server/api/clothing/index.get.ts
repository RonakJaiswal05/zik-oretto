import { eq, desc, and, like } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  const { category, search } = getQuery(event) as Record<string, string>
  const db = getDb()

  const conditions = [eq(clothingProducts.status, 'published')]
  if (category) conditions.push(eq(clothingProducts.categoryId, Number(category)))
  if (search)   conditions.push(like(clothingProducts.name, `%${search}%`))

  const rows = db
    .select({
      id:                   clothingProducts.id,
      slug:                 clothingProducts.slug,
      name:                 clothingProducts.name,
      collectionLabel:      clothingProducts.collectionLabel,
      listingImage:         clothingProducts.listingImage,
      listingLifestyleImage: clothingProducts.listingLifestyleImage,
      mainImage:            clothingProducts.mainImage,
      heroImage:            clothingProducts.heroImage,
      categoryId:           clothingProducts.categoryId,
      categoryName:         categories.name,
      updatedAt:            clothingProducts.updatedAt,
    })
    .from(clothingProducts)
    .leftJoin(categories, eq(clothingProducts.categoryId, categories.id))
    .where(and(...conditions))
    .orderBy(desc(clothingProducts.updatedAt))
    .all()

  return rows
})
