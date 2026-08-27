import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core'
import { sql } from 'drizzle-orm'
import { categories } from './categories'

export const clothingProducts = sqliteTable('clothing_products', {
  id:               integer('id').primaryKey({ autoIncrement: true }),
  slug:             text('slug').notNull().unique(),
  status:           text('status', { enum: ['draft', 'published'] }).notNull().default('draft'),
  name:             text('name').notNull(),
  description:      text('description').notNull().default(''),
  categoryId:       integer('category_id').references(() => categories.id),
  collectionLabel:  text('collection_label').notNull().default(''),
  fabric:           text('fabric').notNull().default(''),
  origin:           text('origin').notNull().default(''),
  colours:          text('colours').notNull().default('[]'),         // JSON: ColourSwatch[]
  listingImage:          text('listing_image'),
  listingLifestyleImage: text('listing_lifestyle_image'),
  heroImage:        text('hero_image'),
  heroVideo:        text('hero_video'),
  mainImage:        text('main_image'),
  photoGallery:        text('photo_gallery').notNull().default('[]'),   // JSON: GalleryImage[]
  galleryHeading:      text('gallery_heading').notNull().default(''),
  gallerySubheading:   text('gallery_subheading').notNull().default(''),
  materialGallery:  text('material_gallery').notNull().default('[]'),// JSON: MaterialCard[]
  specs:            text('specs').notNull().default('[]'),           // JSON: SpecRow[]
  editorialImage:   text('editorial_image'),
  editorialHeading: text('editorial_heading').notNull().default(''),
  editorialBody:    text('editorial_body').notNull().default(''),
  editorialLink:    text('editorial_link').notNull().default(''),
  craftImage:       text('craft_image'),
  craftLabel:       text('craft_label').notNull().default(''),
  craftHeading:     text('craft_heading').notNull().default(''),
  craftBody:        text('craft_body').notNull().default(''),
  craftCta:         text('craft_cta').notNull().default(''),
  relatedIds:       text('related_ids').notNull().default('[]'),     // JSON: number[]
  createdAt:        text('created_at').notNull().default(sql`(datetime('now'))`),
  updatedAt:        text('updated_at').notNull().default(sql`(datetime('now'))`),
})
