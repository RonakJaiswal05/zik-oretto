import { eq, count, desc } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const db = getDb()

  const [ct]   = db.select({ n: count() }).from(clothingProducts).all()
  const [cp]   = db.select({ n: count() }).from(clothingProducts).where(eq(clothingProducts.status, 'published')).all()
  const [ft]   = db.select({ n: count() }).from(furnitureProducts).all()
  const [fp]   = db.select({ n: count() }).from(furnitureProducts).where(eq(furnitureProducts.status, 'published')).all()
  const [cats] = db.select({ n: count() }).from(categories).all()
  const [med]  = db.select({ n: count() }).from(media).all()

  const rClothing = db
    .select({ id: clothingProducts.id, name: clothingProducts.name, slug: clothingProducts.slug, status: clothingProducts.status, updatedAt: clothingProducts.updatedAt })
    .from(clothingProducts).orderBy(desc(clothingProducts.updatedAt)).limit(8).all()
    .map(r => ({ ...r, type: 'clothing' as const }))

  const rFurniture = db
    .select({ id: furnitureProducts.id, name: furnitureProducts.name, slug: furnitureProducts.slug, status: furnitureProducts.status, updatedAt: furnitureProducts.updatedAt })
    .from(furnitureProducts).orderBy(desc(furnitureProducts.updatedAt)).limit(8).all()
    .map(r => ({ ...r, type: 'furniture' as const }))

  const recent = [...rClothing, ...rFurniture]
    .sort((a, b) => (b.updatedAt ?? '').localeCompare(a.updatedAt ?? ''))
    .slice(0, 8)

  return {
    clothing:   { total: ct.n, published: cp.n, drafts: ct.n - cp.n },
    furniture:  { total: ft.n, published: fp.n, drafts: ft.n - fp.n },
    categories: cats.n,
    media:      med.n,
    recent,
  }
})
