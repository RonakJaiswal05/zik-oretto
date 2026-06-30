import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core'

export const navMenus = sqliteTable('nav_menus', {
  id:             integer('id').primaryKey({ autoIncrement: true }),
  menu:           text('menu').notNull().unique(),        // 'clothing' | 'furniture'
  sections:       text('sections').notNull().default('[]'), // JSON: [{label, items:[{label,href}]}]
  featuredImage:  text('featured_image'),
  featuredTag:    text('featured_tag'),
  featuredTitle:  text('featured_title'),
  featuredHref:   text('featured_href'),
})
