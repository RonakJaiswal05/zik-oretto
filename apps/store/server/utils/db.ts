import { createRequire } from 'module'
import { join } from 'path'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import type { BetterSQLite3Database } from 'drizzle-orm/better-sqlite3'
import * as schema from '@oretto/database/schema'

const _require = createRequire(join(process.cwd(), 'package.json'))
const Database: typeof import('better-sqlite3').default = _require('better-sqlite3')

type DB = BetterSQLite3Database<typeof schema>
let _db: DB | null = null

export function getDb(): DB {
  if (!_db) {
    const url = process.env.DATABASE_URL ?? '../../oretto.db'
    const sqlite = new Database(url)
    sqlite.pragma('journal_mode = WAL')
    sqlite.pragma('foreign_keys = ON')
    _db = drizzle(sqlite, { schema })
  }
  return _db
}

export * from '@oretto/database/schema'
