export interface Category {
  id: number
  name: string
  slug: string
  type: 'clothing' | 'furniture'
  description: string | null
  displayOrder: number
  createdAt: string
}
