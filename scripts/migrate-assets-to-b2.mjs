#!/usr/bin/env node
/**
 * One-shot migration: upload apps/store/public/ assets to Backblaze B2
 * and register each file in the media library (SQLite).
 *
 * Idempotent — files already in the DB (by b2_key) are skipped.
 *
 * Usage:
 *   node scripts/migrate-assets-to-b2.mjs
 *   node scripts/migrate-assets-to-b2.mjs --dry-run
 */
import { readFileSync, readdirSync, statSync } from 'fs'
import { join, extname, relative } from 'path'
import { createRequire } from 'module'
import { fileURLToPath } from 'url'
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3'

const __dirname = fileURLToPath(new URL('.', import.meta.url))
const ROOT      = join(__dirname, '..')
const DRY_RUN   = process.argv.includes('--dry-run')

// ── Load .env files (root + apps/admin) ───────────────────────────────────────
function loadDotenv(...paths) {
  for (const p of paths) {
    try {
      const lines = readFileSync(p, 'utf8').split('\n')
      for (const line of lines) {
        const m = line.match(/^([A-Z0-9_]+)\s*=\s*(.*)$/)
        if (m && !process.env[m[1]]) {
          process.env[m[1]] = m[2].trim().replace(/^['"]|['"]$/g, '')
        }
      }
    } catch { /* file absent — skip */ }
  }
}
loadDotenv(join(ROOT, '.env'), join(ROOT, 'apps/admin/.env'))

// ── Validate ───────────────────────────────────────────────────────────────────
const REQUIRED = ['B2_KEY_ID', 'B2_APP_KEY', 'B2_BUCKET', 'B2_ENDPOINT']
const missing  = REQUIRED.filter(k => !process.env[k])
if (missing.length) {
  console.error(`\nMissing env vars: ${missing.join(', ')}`)
  console.error('Copy .env.example to apps/admin/.env and fill in B2 credentials.\n')
  process.exit(1)
}

const BUCKET   = process.env.B2_BUCKET
const ENDPOINT = process.env.B2_ENDPOINT.replace(/\/$/, '')
const CDN      = (process.env.B2_CDN || '').replace(/\/$/, '')

function publicUrl(key) {
  return CDN ? `${CDN}/${key}` : `${ENDPOINT}/${BUCKET}/${key}`
}

// ── B2 client ─────────────────────────────────────────────────────────────────
const s3 = new S3Client({
  endpoint:       process.env.B2_ENDPOINT,
  region:         'auto',
  credentials: {
    accessKeyId:     process.env.B2_KEY_ID,
    secretAccessKey: process.env.B2_APP_KEY,
  },
  forcePathStyle: true,
})

// ── SQLite (via createRequire to handle pnpm ESM symlinks) ───────────────────
const _require  = createRequire(join(ROOT, 'package.json'))
const Database  = _require('better-sqlite3')
const dbPath    = process.env.DATABASE_URL || join(ROOT, 'oretto.db')
const db        = new Database(dbPath)

const checkStmt  = db.prepare('SELECT id FROM media WHERE b2_key = ?')
const insertStmt = db.prepare(
  'INSERT OR IGNORE INTO media (filename, b2_key, b2_url, size, mime_type) VALUES (?, ?, ?, ?, ?)'
)

// ── MIME type map ─────────────────────────────────────────────────────────────
const MIME = {
  '.webp': 'image/webp',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png':  'image/png',
  '.gif':  'image/gif',
  '.svg':  'image/svg+xml',
  '.mp4':  'video/mp4',
  '.webm': 'video/webm',
  '.mov':  'video/quicktime',
}

// ── Walk public dir ───────────────────────────────────────────────────────────
function walk(dir) {
  const out = []
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    const stat = statSync(full)
    if (stat.isDirectory()) out.push(...walk(full))
    else out.push({ full, name, size: stat.size })
  }
  return out
}

const publicDir = join(ROOT, 'apps/store/public')
const files     = walk(publicDir).filter(f => MIME[extname(f.name).toLowerCase()])

// ── Run ───────────────────────────────────────────────────────────────────────
console.log(`\nOretto — asset migration to B2${DRY_RUN ? ' (DRY RUN)' : ''}`)
console.log(`Bucket:  ${BUCKET}`)
console.log(`CDN:     ${CDN || '(none — using endpoint URL)'}`)
console.log(`DB:      ${dbPath}`)
console.log(`Files:   ${files.length} media files in apps/store/public/\n`)

let uploaded = 0, skipped = 0, failed = 0

for (const file of files) {
  const relPath = relative(publicDir, file.full).replace(/\\/g, '/')
  const key     = `public/${relPath}`
  const mime    = MIME[extname(file.name).toLowerCase()]
  const url     = publicUrl(key)

  // Idempotency check
  if (checkStmt.get(key)) {
    console.log(`  SKIP  ${relPath}`)
    skipped++
    continue
  }

  if (DRY_RUN) {
    console.log(`  WOULD  ${relPath}  →  ${url}`)
    uploaded++
    continue
  }

  try {
    await s3.send(new PutObjectCommand({
      Bucket:        BUCKET,
      Key:           key,
      Body:          readFileSync(file.full),
      ContentType:   mime,
      ContentLength: file.size,
    }))
    insertStmt.run(file.name, key, url, file.size, mime)
    console.log(`  OK    ${relPath}`)
    uploaded++
  } catch (err) {
    console.error(`  FAIL  ${relPath}  —  ${err.message}`)
    failed++
  }
}

console.log(`\n${DRY_RUN ? 'Dry run' : 'Done'}: ${uploaded} ${DRY_RUN ? 'would upload' : 'uploaded'}, ${skipped} skipped, ${failed} failed.`)
if (!DRY_RUN && uploaded > 0 && CDN) {
  console.log(`\nFiles available at: ${CDN}/public/<filename>`)
  console.log(`Example: ${CDN}/public/${files[0]?.name}`)
}

db.close()
