import { eq } from 'drizzle-orm'

interface RawHotspot {
  x: string
  y: string
  productType?: 'clothing' | 'furniture'
  productId?:   number
  // legacy embedded format
  product?: { image?: string; name?: string; price?: string }
}

export async function resolveHotspots(raw: RawHotspot[]) {
  const db = getDb()
  return raw.map(spot => {
    // Legacy format — already has embedded product data
    if (!spot.productId || !spot.productType) {
      return { x: spot.x, y: spot.y, product: spot.product ?? {} }
    }

    let product: { image: string; name: string } | null = null
    if (spot.productType === 'clothing') {
      const p = db.select({ name: clothingProducts.name, image: clothingProducts.mainImage })
        .from(clothingProducts).where(eq(clothingProducts.id, spot.productId)).get()
      if (p) product = { name: p.name, image: p.image ?? '' }
    } else {
      const p = db.select({ name: furnitureProducts.name, image: furnitureProducts.mainImage })
        .from(furnitureProducts).where(eq(furnitureProducts.id, spot.productId)).get()
      if (p) product = { name: p.name, image: p.image ?? '' }
    }

    return { x: spot.x, y: spot.y, productType: spot.productType, productId: spot.productId, product: product ?? {} }
  })
}
