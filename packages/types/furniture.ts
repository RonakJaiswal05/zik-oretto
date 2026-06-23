import type { GalleryImage, MaterialCard, SpecRow } from './clothing'

export type { GalleryImage, MaterialCard, SpecRow }

export interface FurnitureProduct {
  id: number
  slug: string
  status: 'draft' | 'published'
  name: string
  description: string
  categoryId: number
  collectionLabel: string
  material: string
  dimensions: string
  weight: string
  finish: string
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

export type FurnitureProductInsert = Omit<FurnitureProduct, 'id' | 'createdAt' | 'updatedAt'>
