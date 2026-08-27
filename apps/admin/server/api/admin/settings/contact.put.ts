export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const b   = await readBody(event)
  const db  = getDb()
  const payload = {
    email:        b.email        ?? '',
    phone:        b.phone        ?? '',
    whatsapp:     b.whatsapp     ?? '',
    address:      b.address      ?? '',
    addressHours: b.addressHours ?? '',
  }
  db.insert(siteSettings)
    .values({ id: 1, ...payload })
    .onConflictDoUpdate({ target: siteSettings.id, set: payload })
    .run()
  return db.select().from(siteSettings).get()
})
