export interface ColourSwatch {
  name: string
  hex: string
}

export interface GalleryImage {
  src: string
  label: string
}

export interface MaterialCard {
  src: string
  title: string
  desc: string
}

export interface SpecRow {
  label: string
  value: string
}

export interface ClothingProduct {
  id: number
  slug: string
  status: 'draft' | 'published'
  name: string
  description: string
  categoryId: number
  collectionLabel: string
  fabric: string
  origin: string
  colours: ColourSwatch[]
  heroImage: string | null
  mainImage: string | null
  photoGallery: GalleryImage[]
  materialGallery: MaterialCard[]
  specs: SpecRow[]
  editorialImage: string | null
  editorialHeading: string
  editorialBody: string
  editorialLink: string
  craftImage: string | null
  craftLabel: string
  craftHeading: string
  craftBody: string
  craftCta: string
  relatedIds: number[]
  createdAt: string
  updatedAt: string
}

export type ClothingProductInsert = Omit<ClothingProduct, 'id' | 'createdAt' | 'updatedAt'>
