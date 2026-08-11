export default defineEventHandler(async () => {
  const db  = getDb()
  const row = db.select().from(siteSettings).get()
  return row ?? { email: '', phone: '', whatsapp: '', address: '', addressHours: '' }
})
