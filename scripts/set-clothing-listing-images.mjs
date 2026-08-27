// Sets listingImage (reuse already-uploaded 2.png / mainImage) and listingLifestyleImage
// (upload 3.png fresh — it was never uploaded in the original batch) for all 9 clothing products.

import { readFileSync, statSync } from 'fs';
import { join } from 'path';

const BASE = process.env.ADMIN_BASE_URL ?? 'https://oretto.testingmcs.com';
const EMAIL = process.env.ADMIN_EMAIL ?? 'admin@oretto.com';
const PASSWORD = process.env.ADMIN_PASSWORD;
if (!PASSWORD) { console.error('Missing ADMIN_PASSWORD'); process.exit(1); }

const IMG_ROOT = 'C:/Users/asus/AppData/Local/Temp/claude/D--Oretto/eb5db1d3-12a1-478f-a518-af1503fe8129/scratchpad/clothing_images';

const FOLDERS = {
  'cappotto-oliva':    '_The Cappotto Oliva',
  'trench-lungo':      'The Trench Lungo',
  'top-piega':         'The Top Piega',
  'blazer-fascia':     'The Blazer Fascia',
  'coord-fluida':      'The Coord Fluida',
  'abito-asimmetria':  'The Abito Asimmetria',
  'abito-onda':        'The Abito Onda',
  'bermuda-piega':     'The Bermuda Piega',
  'body-balza':        'The Body Balza',
};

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

async function uploadFile(filePath) {
  const buf = readFileSync(filePath);
  const size = statSync(filePath).size;
  const filename = filePath.split(/[\\/]/).pop();
  const { presignedUrl, key, publicUrl } = await api('/api/admin/media/presign', {
    method: 'POST', body: JSON.stringify({ filename, mimeType: 'image/png', size }),
  });
  const putRes = await fetch(presignedUrl, { method: 'PUT', headers: { 'content-type': 'image/png' }, body: buf });
  if (!putRes.ok) throw new Error(`B2 PUT failed for ${filename}: ${putRes.status}`);
  await api('/api/admin/media', { method: 'POST', body: JSON.stringify({ filename, b2Key: key, b2Url: publicUrl, size, mimeType: 'image/png' }) });
  console.log(`  uploaded ${filename} (${(size / 1024 / 1024).toFixed(2)} MB) -> ${publicUrl}`);
  return publicUrl;
}

async function run() {
  await login();
  const all = await api('/api/admin/clothing');

  for (const [slug, folder] of Object.entries(FOLDERS)) {
    const stub = all.find(p => p.slug === slug);
    if (!stub) { console.log(`SKIP ${slug}: not found`); continue; }
    const current = await api(`/api/admin/clothing/${stub.id}`);

    console.log(`\n=== ${slug} ===`);
    const listingLifestyleImage = await uploadFile(join(IMG_ROOT, folder, '3.png'));
    const listingImage = current.mainImage; // reuse the already-uploaded 2.png

    const body = { ...current, listingImage, listingLifestyleImage };
    delete body.id; delete body.createdAt; delete body.updatedAt;
    await api(`/api/admin/clothing/${stub.id}`, { method: 'PUT', body: JSON.stringify(body) });
    console.log(`Set listing images for ${slug} (id ${stub.id})`);
  }
  console.log('\nDone.');
}

run().catch(e => { console.error('FAILED:', e); process.exit(1); });
