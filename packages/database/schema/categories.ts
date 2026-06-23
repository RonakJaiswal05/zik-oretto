import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core'
import { sql } from 'drizzle-orm'

export const categories = sqliteTable('categories', {
  id:           integer('id').primaryKey({ autoIncrement: true }),
  name:         text('name').notNull(),
  slug:         text('slug').notNull().unique(),
  type:         text('type', { enum: ['clothing', 'furniture'] }).notNull(),
  description:  text('description'),
  displayOrder: integer('display_order').notNull().default(0),
  createdAt:    text('created_at').notNull().default(sql`(datetime('now'))`),
})
