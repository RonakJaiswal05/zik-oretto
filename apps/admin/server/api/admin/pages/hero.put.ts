import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const b  = await readBody(event)
  const db = getDb()
  db.update(homepageHero)
    .set({ slides: JSON.stringify(b.slides ?? []) })
    .where(eq(homepageHero.id, 1))
    .run()
  const row = db.select().from(homepageHero).get()
  return { ...row!, slides: JSON.parse(row!.slides) }
})
