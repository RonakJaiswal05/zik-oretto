// Interior design projects shown on /oretto-living and /interior-design.
// Titles describe what the renders show. Project names and locations stay off
// the site until Oretto confirms which projects are not under NDA.

export interface LivingImage {
  /** Base path without the width suffix; each image ships as -800.webp and -1600.webp (16:9) */
  base: string
  alt:  string
}

export interface LivingProject {
  slug:   string
  title:  string
  kind:   string
  images: LivingImage[]
}

export const livingProjects: LivingProject[] = [
  {
    slug:  'stone-timber-residence',
    title: 'A house of stone and timber',
    kind:  'Residence — Interiors',
    images: [
      { base: '/living/stone-timber-residence-1', alt: 'Double-height dining room with a long stone table under a copper sculpture' },
      { base: '/living/stone-timber-residence-2', alt: 'Living room with curved sofas, a timber ceiling and a bronze sculpture' },
      { base: '/living/stone-timber-residence-3', alt: 'Lounge with a leather sofa beneath a large aquarium painting' },
      { base: '/living/stone-timber-residence-4', alt: 'Grand piano in a sunlit living room' },
      { base: '/living/stone-timber-residence-5', alt: 'Sitting room with an olive wall and a sculptural floor lamp' },
    ],
  },
  {
    slug:  'garden-villa',
    title: 'A garden villa',
    kind:  'Residence — Interiors',
    images: [
      { base: '/living/garden-villa-1', alt: 'Living room with a linen sofa, a travertine coffee table and floor-to-ceiling glass' },
      { base: '/living/garden-villa-2', alt: 'Kitchen with a stone island and timber cabinetry, the dining table beyond' },
      { base: '/living/garden-villa-3', alt: 'Bedroom with timber panelling and sheer curtains to the garden' },
      { base: '/living/garden-villa-4', alt: 'Entrance hall with a floating stone stair beside a planted void' },
    ],
  },
  {
    slug:  'courtyard-villa',
    title: 'A courtyard villa',
    kind:  'Residence — Interiors',
    images: [
      { base: '/living/courtyard-villa-1', alt: 'Living room with a low white sofa and a woven pendant, open to a pool terrace' },
      { base: '/living/courtyard-villa-2', alt: 'Dining room with a timber table, rattan chairs and woven pendants' },
      { base: '/living/courtyard-villa-3', alt: 'Bedroom in linen and timber, with doors open to the palms' },
    ],
  },
]

/** srcset for a LivingImage: the 800 and 1600 wide files */
export function livingSrcset(img: LivingImage) {
  return `${img.base}-800.webp 800w, ${img.base}-1600.webp 1600w`
}
