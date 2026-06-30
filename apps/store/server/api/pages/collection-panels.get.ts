import { eq } from 'drizzle-orm'

export default defineEventHandler(async () => {
  const db = getDb()
  const furniture = db.select().from(collectionPanels).where(eq(collectionPanels.type, 'furniture')).get()
  const clothing  = db.select().from(collectionPanels).where(eq(collectionPanels.type, 'clothing')).get()
  return { furniture, clothing }
})
