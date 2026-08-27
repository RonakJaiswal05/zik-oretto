import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core'

export const homepageHero = sqliteTable('homepage_hero', {
  id:            integer('id').primaryKey({ autoIncrement: true }),
  slides:        text('slides').notNull().default('[]'), // JSON: [{type,src,webmSrc?,poster?,alt?}]
  label:         text('label'),
  headingMain:   text('heading_main'),
  headingItalic: text('heading_italic'),
  ctaText:       text('cta_text'),
  ctaHref:       text('cta_href'),
})

export const editorialCards = sqliteTable('editorial_cards', {
  id:           integer('id').primaryKey({ autoIncrement: true }),
  type:         text('type').notNull().unique(), // 'clothing' | 'furniture'
  image:        text('image'),
  headingPlain: text('heading_plain'),
  headingItalic:text('heading_italic'),
  body:         text('body'),
  cta:          text('cta'),
  href:         text('href'),
})

export const collectionPanels = sqliteTable('collection_panels', {
  id:            integer('id').primaryKey({ autoIncrement: true }),
  type:          text('type').notNull().unique(), // 'clothing' | 'furniture'
  image:         text('image'),
  headingMain:   text('heading_main'),
  headingItalic: text('heading_italic'),
  buttonLabel:   text('button_label'),
  href:          text('href'),
  bannerImage:   text('banner_image'), // full-width banner at the top of /furniture-collections or /clothing-collections
  heroVideo:     text('hero_video'), // background video on the /furniture or /clothing landing page hero
})

export const portfolioSection = sqliteTable('portfolio_section', {
  id:            integer('id').primaryKey({ autoIncrement: true }),
  headingMain:   text('heading_main').notNull().default(''),
  headingItalic: text('heading_italic').notNull().default(''),
})

export const siteSettings = sqliteTable('site_settings', {
  id:           integer('id').primaryKey({ autoIncrement: true }),
  email:        text('email').notNull().default(''),
  phone:        text('phone').notNull().default(''),
  whatsapp:     text('whatsapp').notNull().default(''),
  address:      text('address').notNull().default(''),
  addressHours: text('address_hours').notNull().default(''),
})
