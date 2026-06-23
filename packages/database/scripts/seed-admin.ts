#!/usr/bin/env tsx
/**
 * Creates or updates an admin user.
 * Usage: pnpm seed:admin <email> <password>
 */
import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import { eq } from 'drizzle-orm'
import bcrypt from 'bcryptjs'
import { adminUsers } from '../schema/admin-users.js'

const [,, email, password] = process.argv

if (!email || !password) {
  console.error('Usage: pnpm seed:admin <email> <password>')
  process.exit(1)
}

if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  console.error('Error: invalid email address')
  process.exit(1)
}

if (password.length < 8) {
  console.error('Error: password must be at least 8 characters')
  process.exit(1)
}

const url = process.env.DATABASE_URL ?? '../../oretto.db'
const sqlite = new Database(url)
sqlite.pragma('journal_mode = WAL')
sqlite.pragma('foreign_keys = ON')
const db = drizzle(sqlite)

const hash = await bcrypt.hash(password, 12)

const existing = db.select().from(adminUsers).where(eq(adminUsers.email, email)).get()

if (existing) {
  db.update(adminUsers).set({ passwordHash: hash }).where(eq(adminUsers.email, email)).run()
  console.log(`✓ Updated password for ${email}`)
} else {
  db.insert(adminUsers).values({ email, passwordHash: hash }).run()
  console.log(`✓ Created admin: ${email}`)
}

sqlite.close()
