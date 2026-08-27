// HISTORICAL ONE-OFF FIX (2026-08-27) — kept for the record, not meant to be re-run.
// upload-clothing-oretto-editions.mjs's slots() already has the corrected mapping baked in,
// so a fresh run of that script doesn't need this. This script exists only because the first
// batch of 9 products was already created with the wrong mapping before the client's Asset
// Requirements doc arrived, and re-uploading ~100 files just to fix field assignment would
// have been wasteful — this instead re-points each product's image fields at the URLs already
// sitting in B2 (parsed from that run's upload log), with zero re-upload.
//
// Corrects the image-field mapping on the 9 already-created clothing products.
// Reuses the URLs already uploaded to B2 (parsed from the upload logs) — does NOT re-upload
// any files. Fixes: heroImage, photoGallery, materialGallery, editorialImage per the client's
// "Product Detail Page – Asset Requirements.docx":
//   heroImage      -> 1920x1080.png                      (poster for the hero video)
//   photoGallery   -> 1400×900 px set (base,(2),(3))      (Front/Side/Detail views)
//   materialGallery-> 700×1000 px set (base,(2)(3)(4)(5)) (fabric/stitching close-ups)
//   editorialImage -> 1200×680 px (base)                  (lifestyle/editorial shot)
//   craftImage     -> 1200×680 px (2)                     (not in the spec doc; reasonable leftover)
//   mainImage      -> 2.png                                (not in the spec doc; reasonable leftover)

import { readFileSync } from 'fs';

const BASE = process.env.ADMIN_BASE_URL ?? 'https://oretto.testingmcs.com';
const EMAIL = process.env.ADMIN_EMAIL ?? 'admin@oretto.com';
const PASSWORD = process.env.ADMIN_PASSWORD;
if (!PASSWORD) { console.error('Missing ADMIN_PASSWORD'); process.exit(1); }

// filename -> public URL, parsed from the upload log for the 8-product batch
const LOG_PATH = 'C:/Users/asus/AppData/Local/Temp/claude/D--Oretto/eb5db1d3-12a1-478f-a518-af1503fe8129/scratchpad/upload-log-8products.txt';

function parseLog(text) {
  // returns { [productHeading]: { [filename]: url } }
  const sections = {};
  let current = null;
  for (const line of text.split('\n')) {
    const h = line.match(/^=== (.+?) \(([a-z0-9-]+)\) ===/);
    if (h) { current = h[2]; sections[current] = {}; continue; }
    const u = line.match(/^\s*uploaded (.+?) \([\d.]+ MB\) -> (\S+)/);
    if (u && current) { sections[current][u[1]] = u[2]; }
  }
  return sections;
}

const bySlug = parseLog(readFileSync(LOG_PATH, 'utf8'));

// Cappotto Oliva was uploaded in an earlier, separate (non-logged-to-file) run — hardcode its map.
bySlug['cappotto-oliva'] = {
  '1400 × 900 px.png':       'https://f005.backblazeb2.com/file/oretto-media/uploads/2026/08/d20a7e985d6d-1400___900_px.png',
  '1920x1080.png':           'https://f005.backblazeb2.com/file/oretto-media/uploads/2026/08/f6a916aeb082-1920x1080.png',
  '700 × 1000 px.png':       'https://f005.backblazeb2.com/file/oretto-media/uploads/2026/08/d706dca04d7f-700___1000_px.png',
  '700 × 1000 px (2).png':   'https://f005.backblazeb2.com/file/oretto-media/uploads/2026/08/cabae4ebf0da-700___1000_px__2_.png',
  '700 × 1000 px (3).png':   'https://f005.backblazeb2.com/file/oretto-media/uploads/2026/08/1a43785ee003-700___1000_px__3_.png',
  '700 × 1000 px (4).png':   'https://f005.backblazeb2.com/file/oretto-media/uploads/2026/08/95a269b9966d-700___1000_px__4_.png',
  '700 × 1000 px (5).png':   'https://f005.backblazeb2.com/file/oretto-media/uploads/2026/08/f1cd67948085-700___1000_px__5_.png',
  '1200 × 680 px.png':       'https://f005.backblazeb2.com/file/oretto-media/uploads/2026/08/9fdea2e75671-1200___680_px.png',
  '1200 × 680 px (2).png':   'https://f005.backblazeb2.com/file/oretto-media/uploads/2026/08/009c422f278e-1200___680_px__2_.png',
  '1400 × 900 px (2).png':   'https://f005.backblazeb2.com/file/oretto-media/uploads/2026/08/9ee5be9cca61-1400___900_px__2_.png',
  '1400 × 900 px (3).png':   'https://f005.backblazeb2.com/file/oretto-media/uploads/2026/08/e9e74d9ccf81-1400___900_px__3_.png',
  '2.png':                   'https://f005.backblazeb2.com/file/oretto-media/uploads/2026/08/6684fd10e923-2.png',
};

const slugs = ['cappotto-oliva', 'trench-lungo', 'top-piega', 'blazer-fascia', 'coord-fluida', 'abito-asimmetria', 'abito-onda', 'bermuda-piega', 'body-balza'];

let cookie = '';
async function login() {
  const res = await fetch(`${BASE}/api/admin/auth/login`, {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email: EMAIL, password: PASSWORD }),
  });
  if (!res.ok) throw new Error(`Login failed: ${res.status}`);
  cookie = res.headers.get('set-cookie').split(';')[0];
}
async function api(path, opts = {}) {
  const res = await fetch(`${BASE}${path}`, { ...opts, headers: { 'content-type': 'application/json', cookie, ...(opts.headers || {}) } });
  if (!res.ok) throw new Error(`${opts.method || 'GET'} ${path} -> ${res.status}: ${await res.text()}`);
  return res.json();
}

async function run() {
  await login();
  const all = await api('/api/admin/clothing');

  for (const slug of slugs) {
    const map = bySlug[slug];
    if (!map) { console.log(`SKIP ${slug}: no upload log found`); continue; }
    const stub = all.find(p => p.slug === slug);
    if (!stub) { console.log(`SKIP ${slug}: not found on server`); continue; }
    const current = await api(`/api/admin/clothing/${stub.id}`);

    const heroImage      = map['1920x1080.png'];
    const photoGallery = [
      { src: map['1400 × 900 px.png'],     label: `${current.name} — front view` },
      { src: map['1400 × 900 px (2).png'], label: `${current.name} — side view` },
      { src: map['1400 × 900 px (3).png'], label: `${current.name} — detail view` },
    ];
    const materialSrcs = [
      map['700 × 1000 px.png'], map['700 × 1000 px (2).png'], map['700 × 1000 px (3).png'],
      map['700 × 1000 px (4).png'], map['700 × 1000 px (5).png'],
    ];
    const materialGallery = current.materialGallery.map((m, i) => ({ ...m, src: materialSrcs[i] }));
    const editorialImage = map['1200 × 680 px.png'];
    const craftImage     = map['1200 × 680 px (2).png'];
    const mainImage       = map['2.png'];

    const missing = Object.entries({ heroImage, editorialImage, craftImage, mainImage }).filter(([, v]) => !v);
    if (missing.length) console.log(`  WARNING ${slug}: missing ${missing.map(m => m[0]).join(', ')}`);

    const body = { ...current, heroImage, photoGallery, materialGallery, editorialImage, craftImage, mainImage };
    delete body.id; delete body.createdAt; delete body.updatedAt;

    await api(`/api/admin/clothing/${stub.id}`, { method: 'PUT', body: JSON.stringify(body) });
    console.log(`Fixed ${slug} (id ${stub.id})`);
  }
  console.log('\nDone.');
}

run().catch(e => { console.error('FAILED:', e); process.exit(1); });
