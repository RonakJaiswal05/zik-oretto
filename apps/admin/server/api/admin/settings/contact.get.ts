export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const db  = getDb()
  const row = db.select().from(siteSettings).get()
  if (!row) return { email: '', phone: '', whatsapp: '', address: '', addressHours: '' }
  return row
})
