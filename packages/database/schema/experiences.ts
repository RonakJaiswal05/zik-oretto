import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core'

export const experiences = sqliteTable('experiences', {
  id:           integer('id').primaryKey({ autoIncrement: true }),
  slug:         text('slug').notNull().unique(),
  title:        text('title').notNull(),
  category:     text('category').notNull().default(''),
  subtitle:     text('subtitle').default(''),
  image:        text('image').default(''),
  hotspots:     text('hotspots').notNull().default('[]'), // JSON [{x,y,product:{name,price,image}}]
  displayOrder: integer('display_order').notNull().default(0),
})

export const experiencePage = sqliteTable('experience_page', {
  id:            integer('id').primaryKey({ autoIncrement: true }),
  headingMain:   text('heading_main').default('Design felt, '),
  headingItalic: text('heading_italic').default('not just seen.'),
  description:   text('description').default('Step inside the world of Oretto. Every space, session, and material is an invitation to feel what good design actually means.'),
})
