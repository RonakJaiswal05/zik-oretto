import { getDb, adminUsers } from '@oretto/database'
import { eq } from 'drizzle-orm'
import bcrypt from 'bcryptjs'
import { SignJWT } from 'jose'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const email    = (body?.email    ?? '').trim().toLowerCase()
  const password = (body?.password ?? '').trim()

  if (!email || !password) {
    throw createError({ statusCode: 400, message: 'Email and password required' })
  }

  const db   = getDb()
  const user = db.select().from(adminUsers).where(eq(adminUsers.email, email)).get()

  // Constant-time-ish: always hash even on miss to avoid timing attacks
  const dummyHash = '$2b$12$invalidhashfortimingprotection0000000000000000000'
  const hashToCheck = user?.passwordHash ?? dummyHash
  const valid = await bcrypt.compare(password, hashToCheck)

  if (!user || !valid) {
    throw createError({ statusCode: 401, message: 'Invalid credentials' })
  }

  const config = useRuntimeConfig()
  const secret = new TextEncoder().encode(config.jwtSecret)

  const token = await new SignJWT({ sub: String(user.id), email: user.email })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(secret)

  setCookie(event, 'admin_token', token, {
    httpOnly:  true,
    secure:    process.env.NODE_ENV === 'production',
    sameSite:  'lax',
    maxAge:    60 * 60 * 24 * 7,
    path:      '/',
  })

  return { ok: true }
})
