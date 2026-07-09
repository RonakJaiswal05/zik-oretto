import { eq } from 'drizzle-orm'
import bcrypt from 'bcryptjs'

export default defineEventHandler(async (event) => {
  const user = await useAuthGuard(event)
  const body = await readBody(event)
  const currentPassword = (body?.currentPassword ?? '').trim()
  const newPassword     = (body?.newPassword ?? '').trim()

  if (!currentPassword || !newPassword) {
    throw createError({ statusCode: 400, message: 'Both passwords required' })
  }
  if (newPassword.length < 8) {
    throw createError({ statusCode: 400, message: 'New password must be at least 8 characters' })
  }

  const db  = getDb()
  const row = db.select().from(adminUsers).where(eq(adminUsers.id, Number(user.id))).get()
  if (!row) throw createError({ statusCode: 404, message: 'User not found' })

  const valid = await bcrypt.compare(currentPassword, row.passwordHash)
  if (!valid) throw createError({ statusCode: 401, message: 'Current password is incorrect' })

  const hash = await bcrypt.hash(newPassword, 12)
  db.update(adminUsers).set({ passwordHash: hash }).where(eq(adminUsers.id, row.id)).run()

  return { ok: true }
})
