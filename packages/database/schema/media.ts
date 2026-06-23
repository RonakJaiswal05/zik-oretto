import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core'
import { sql } from 'drizzle-orm'

export const media = sqliteTable('media', {
  id:         integer('id').primaryKey({ autoIncrement: true }),
  filename:   text('filename').notNull(),
  b2Key:      text('b2_key').notNull().unique(),
  b2Url:      text('b2_url').notNull(),
  size:       integer('size').notNull(),
  mimeType:   text('mime_type').notNull(),
  uploadedAt: text('uploaded_at').notNull().default(sql`(datetime('now'))`),
})
