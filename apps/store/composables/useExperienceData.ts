export interface Hotspot {
  x: string
  y: string
  productType?: 'clothing' | 'furniture'
  productId?:   number
  product: {
    image: string
    name: string
    price?: string
    slug?: string
  }
}

export interface Experience {
  slug: string
  title: string
  category: string
  subtitle: string
  image: string
  hotspots: Hotspot[]
}

export const experiences: Experience[] = [
  {
    slug: 'the-showroom-tour',
    title: 'The Showroom Tour',
    category: 'In-Store',
    subtitle: 'A way of thinking.',
    image: '/Image5.jpg',
    hotspots: [
      { x: '36%', y: '54%', product: { image: '/Image4.jpg', name: 'The Axis Chair',    price: 'From £2,400' } },
      { x: '63%', y: '42%', product: { image: '/Image9.jpg', name: 'Accent Side Table', price: 'From £980'   } },
    ],
  },
  {
    slug: 'private-design-session',
    title: 'Private Design Session',
    category: 'Consultation',
    subtitle: 'Designed around you.',
    image: '/Image1.png',
    hotspots: [
      { x: '42%', y: '56%', product: { image: '/Image4.jpg', name: 'Arc Sofa',          price: 'From £3,200' } },
      { x: '68%', y: '38%', product: { image: '/Image8.jpg', name: 'Walnut Coffee Table',price: 'From £1,650' } },
    ],
  },
  {
    slug: 'the-material-library',
    title: 'The Material Library',
    category: 'Materials',
    subtitle: 'Touch before you decide.',
    image: '/Image4.jpg',
    hotspots: [
      { x: '28%', y: '60%', product: { image: '/Image1.png', name: 'Bouclé Fabric',     price: 'From £120'   } },
      { x: '58%', y: '44%', product: { image: '/Image8.jpg', name: 'Walnut Finish',      price: 'From £280'   } },
    ],
  },
  {
    slug: 'commission-a-piece',
    title: 'Commission a Piece',
    category: 'Bespoke',
    subtitle: 'Made once, made right.',
    image: '/Image8.jpg',
    hotspots: [
      { x: '44%', y: '52%', product: { image: '/Image9.jpg', name: 'Bespoke Dining Table', price: 'From £4,800' } },
    ],
  },
  {
    slug: 'seasonal-preview-evening',
    title: 'Seasonal Preview Evening',
    category: 'Collections',
    subtitle: 'First to see, first to feel.',
    image: '/Image11.jpg',
    hotspots: [
      { x: '34%', y: '56%', product: { image: '/Image4.jpg',  name: 'New Season Chair', price: 'From £1,950' } },
      { x: '62%', y: '40%', product: { image: '/Image5.jpg',  name: 'Lounge Ottoman',   price: 'From £850'   } },
    ],
  },
  {
    slug: 'the-makers-studio',
    title: "The Maker's Studio",
    category: 'Behind the Craft',
    subtitle: 'Where it all begins.',
    image: '/Image9.jpg',
    hotspots: [
      { x: '40%', y: '55%', product: { image: '/Image8.jpg', name: 'Walnut Frame Detail', price: 'From £3,600' } },
    ],
  },
]

export function useExperienceData() {
  function getBySlug(slug: string): Experience {
    return experiences.find(e => e.slug === slug) ?? experiences[0]
  }
  function getOthers(slug: string): Experience[] {
    return experiences.filter(e => e.slug !== slug)
  }
  return { experiences, getBySlug, getOthers }
}
