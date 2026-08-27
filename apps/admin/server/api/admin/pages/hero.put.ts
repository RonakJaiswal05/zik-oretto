import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const b  = await readBody(event)
  const db = getDb()
  const slides = JSON.stringify(b.slides ?? [])
  db.insert(homepageHero)
    .values({ id: 1, slides })
    .onConflictDoUpdate({ target: homepageHero.id, set: { slides } })
    .run()
  const row = db.select().from(homepageHero).get()
  return { ...row!, slides: JSON.parse(row!.slides) }
})
