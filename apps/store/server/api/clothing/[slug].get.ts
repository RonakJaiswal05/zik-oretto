import { eq, inArray } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')!
  const db   = getDb()

  const row = db
    .select()
    .from(clothingProducts)
    .where(eq(clothingProducts.slug, slug))
    .get()

  if (!row || row.status !== 'published') {
    throw createError({ statusCode: 404, message: 'Product not found' })
  }

  const parsed = {
    ...row,
    colours:         JSON.parse(row.colours         || '[]'),
    photoGallery:    JSON.parse(row.photoGallery     || '[]'),
    materialGallery: JSON.parse(row.materialGallery  || '[]'),
    specs:           JSON.parse(row.specs            || '[]'),
    relatedIds:      JSON.parse(row.relatedIds       || '[]') as number[],
  }

  // Expand related products
  const relatedIds: number[] = parsed.relatedIds.slice(0, 4)
  const related = relatedIds.length
    ? db.select({
        id:              clothingProducts.id,
        slug:            clothingProducts.slug,
        name:            clothingProducts.name,
        collectionLabel: clothingProducts.collectionLabel,
        mainImage:       clothingProducts.mainImage,
      })
      .from(clothingProducts)
      .where(inArray(clothingProducts.id, relatedIds))
      .all()
      .map(p => ({
        id:       p.id,
        slug:     p.slug,
        image:    p.mainImage || '',
        category: p.collectionLabel || '',
        title:    p.name,
      }))
    : []

  return { ...parsed, related }
})
