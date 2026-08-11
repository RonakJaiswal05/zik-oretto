import { eq, sql } from 'drizzle-orm'

function str(v: unknown) { return typeof v === 'string' ? v.trim() : '' }
function json(v: unknown) { return JSON.stringify(Array.isArray(v) ? v : []) }
function nullable(v: unknown) { const s = str(v); return s || null }

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)

  const id = Number(getRouterParam(event, 'id'))
  if (!id) throw createError({ statusCode: 400, message: 'Invalid id' })

  const b = await readBody(event)
  if (!str(b?.name)) throw createError({ statusCode: 400, message: 'Name is required' })
  if (!str(b?.slug)) throw createError({ statusCode: 400, message: 'Slug is required' })

  const db = getDb()
  const existing = db.select({ id: furnitureProducts.id }).from(furnitureProducts).where(eq(furnitureProducts.id, id)).get()
  if (!existing) throw createError({ statusCode: 404, message: 'Product not found' })

  try {
    const row = db.update(furnitureProducts).set({
      name:             str(b.name),
      slug:             str(b.slug).toLowerCase(),
      status:           b.status === 'published' ? 'published' : 'draft',
      description:      str(b.description),
      categoryId:       b.categoryId ? Number(b.categoryId) : null,
      collectionLabel:  str(b.collectionLabel),
      material:         str(b.material),
      dimensions:       str(b.dimensions),
      weight:           str(b.weight),
      finish:           str(b.finish),
      listingImage:          nullable(b.listingImage),
      listingLifestyleImage: nullable(b.listingLifestyleImage),
      heroImage:        nullable(b.heroImage),
      heroVideo:        nullable(b.heroVideo),
      mainImage:        nullable(b.mainImage),
      photoGallery:      json(b.photoGallery),
      galleryHeading:    str(b.galleryHeading),
      gallerySubheading: str(b.gallerySubheading),
      materialGallery:   json(b.materialGallery),
      specs:            json(b.specs),
      editorialImage:   nullable(b.editorialImage),
      editorialHeading: str(b.editorialHeading),
      editorialBody:    str(b.editorialBody),
      editorialLink:    str(b.editorialLink),
      craftImage:       nullable(b.craftImage),
      craftLabel:       str(b.craftLabel),
      craftHeading:     str(b.craftHeading),
      craftBody:        str(b.craftBody),
      craftCta:         str(b.craftCta),
      relatedIds:       json(b.relatedIds),
      updatedAt:        sql`(datetime('now'))`,
    }).where(eq(furnitureProducts.id, id)).returning().get()
    return row
  } catch (e: any) {
    if (e?.message?.includes('UNIQUE')) throw createError({ statusCode: 409, message: `Slug "${str(b.slug)}" is already in use` })
    throw e
  }
})
