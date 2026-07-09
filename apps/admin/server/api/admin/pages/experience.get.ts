export default defineEventHandler(async (event) => {
  await useAuthGuard(event)
  const db  = getDb()
  const row = db.select().from(experiencePage).get()
  if (!row) return { headingMain: 'Design felt, ', headingItalic: 'not just seen.', description: 'Step inside the world of Oretto. Every space, session, and material is an invitation to feel what good design actually means.' }
  return row
})
