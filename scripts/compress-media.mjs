// Compresses every image + video referenced by furniture/clothing products on production:
//   - Images: downloaded, converted PNG -> WebP (sharp, quality 82), re-uploaded.
//   - Videos: downloaded, re-encoded H.264 CRF 22 + faststart (ffmpeg), re-uploaded.
// Dedupes by URL first (many fields share the same file), so each unique asset is only
// processed once no matter how many products/fields reference it.
//
// Usage:
//   ADMIN_PASSWORD=xxxx node compress-media.mjs --type=furniture --only=celestia-sofa --dry-run
//   ADMIN_PASSWORD=xxxx node compress-media.mjs --type=clothing
//   ADMIN_PASSWORD=xxxx node compress-media.mjs --type=furniture

import { writeFileSync, readFileSync, statSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';
import { execFileSync } from 'child_process';
import sharp from 'sharp'; // resolved via a node_modules/sharp junction (see docs/uploading-products.md)

const BASE = process.env.ADMIN_BASE_URL ?? 'https://oretto.testingmcs.com';
const EMAIL = process.env.ADMIN_EMAIL ?? 'admin@oretto.com';
const PASSWORD = process.env.ADMIN_PASSWORD;
if (!PASSWORD) { console.error('Missing ADMIN_PASSWORD'); process.exit(1); }

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const typeArg = args.find(a => a.startsWith('--type='));
const TYPE = typeArg ? typeArg.split('=')[1] : 'clothing'; // 'clothing' | 'furniture'
const onlyArg = args.find(a => a.startsWith('--only='));
const only = onlyArg ? onlyArg.split('=')[1].split(',') : null;

const TMP = 'C:/Users/asus/AppData/Local/Temp/claude/D--Oretto/eb5db1d3-12a1-478f-a518-af1503fe8129/scratchpad/compress-tmp';
if (!existsSync(TMP)) mkdirSync(TMP, { recursive: true });

const IMAGE_FIELDS = ['heroImage', 'mainImage', 'editorialImage', 'craftImage', 'listingImage', 'listingLifestyleImage'];
const GALLERY_ARRAY_FIELDS = ['photoGallery', 'materialGallery']; // each item has .src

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

async function download(url, outPath, attempt = 1) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Download failed ${url}: ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    writeFileSync(outPath, buf);
    return buf.length;
  } catch (e) {
    if (attempt >= 4) throw e;
    console.log(`  retrying download (attempt ${attempt + 1}) after: ${e.message || e.cause?.message || e}`);
    await new Promise(r => setTimeout(r, 2000 * attempt));
    return download(url, outPath, attempt + 1);
  }
}

async function uploadFile(filePath, mimeType) {
  const buf = readFileSync(filePath);
  const size = statSync(filePath).size;
  const filename = filePath.split(/[\\/]/).pop();
  const { presignedUrl, key, publicUrl } = await api('/api/admin/media/presign', {
    method: 'POST', body: JSON.stringify({ filename, mimeType, size }),
  });
  const putRes = await fetch(presignedUrl, { method: 'PUT', headers: { 'content-type': mimeType }, body: buf });
  if (!putRes.ok) throw new Error(`B2 PUT failed for ${filename}: ${putRes.status}`);
  await api('/api/admin/media', { method: 'POST', body: JSON.stringify({ filename, b2Key: key, b2Url: publicUrl, size, mimeType }) });
  return publicUrl;
}

const urlCache = new Map(); // old url -> { newUrl, oldSize, newSize }

async function compressImage(url) {
  if (urlCache.has(url)) return urlCache.get(url).newUrl;
  const id = url.split('/').pop().replace(/\.[a-z0-9]+$/i, '');
  const srcPath = join(TMP, `${id}-src.png`);
  const outPath = join(TMP, `${id}.webp`);

  const oldSize = await download(url, srcPath);
  await sharp(srcPath)
    .resize({ width: 2200, height: 2200, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 82, effort: 5 })
    .toFile(outPath);
  const newSize = statSync(outPath).size;

  let newUrl = url;
  if (!dryRun) newUrl = await uploadFile(outPath, 'image/webp');
  urlCache.set(url, { newUrl, oldSize, newSize });
  console.log(`  IMG ${id}: ${(oldSize/1024/1024).toFixed(2)}MB -> ${(newSize/1024/1024).toFixed(2)}MB (${Math.round(100-100*newSize/oldSize)}% smaller)${dryRun ? ' [dry-run, not uploaded]' : ''}`);
  return newUrl;
}

async function compressVideo(url) {
  if (urlCache.has(url)) return urlCache.get(url).newUrl;
  const id = url.split('/').pop().replace(/\.[a-z0-9]+$/i, '');
  const srcPath = join(TMP, `${id}-src.mp4`);
  const outPath = join(TMP, `${id}.mp4`);

  const oldSize = await download(url, srcPath);
  execFileSync('ffmpeg', [
    '-y', '-i', srcPath,
    '-c:v', 'libx264', '-crf', '22', '-preset', 'slow',
    '-vf', 'scale=\'min(1920,iw)\':-2',
    '-c:a', 'aac', '-b:a', '128k',
    '-movflags', '+faststart',
    outPath,
  ], { stdio: 'pipe' });
  const newSize = statSync(outPath).size;

  let newUrl = url;
  if (!dryRun) newUrl = await uploadFile(outPath, 'video/mp4');
  urlCache.set(url, { newUrl, oldSize, newSize });
  console.log(`  VID ${id}: ${(oldSize/1024/1024).toFixed(2)}MB -> ${(newSize/1024/1024).toFixed(2)}MB (${Math.round(100-100*newSize/oldSize)}% smaller)${dryRun ? ' [dry-run, not uploaded]' : ''}`);
  return newUrl;
}

async function run() {
  await login();
  const endpoint = TYPE === 'furniture' ? 'furniture' : 'clothing';
  const all = await api(`/api/admin/${endpoint}`);
  const list = only ? all.filter(p => only.includes(p.slug)) : all;

  let totalOld = 0, totalNew = 0;

  const failed = [];
  for (const stub of list) {
    console.log(`\n=== ${stub.name} (${stub.slug}) ===`);
    try {
      const current = await api(`/api/admin/${endpoint}/${stub.id}`);
      const updates = {};

      for (const field of IMAGE_FIELDS) {
        if (current[field]) updates[field] = await compressImage(current[field]);
      }
      if (current.heroVideo) updates.heroVideo = await compressVideo(current.heroVideo);

      for (const arrField of GALLERY_ARRAY_FIELDS) {
        if (Array.isArray(current[arrField]) && current[arrField].length) {
          updates[arrField] = [];
          for (const item of current[arrField]) {
            const newSrc = item.src ? await compressImage(item.src) : item.src;
            updates[arrField].push({ ...item, src: newSrc });
          }
        }
      }

      if (!dryRun) {
        const body = { ...current, ...updates };
        delete body.id; delete body.createdAt; delete body.updatedAt;
        await api(`/api/admin/${endpoint}/${stub.id}`, { method: 'PUT', body: JSON.stringify(body) });
        console.log(`  Updated ${stub.slug}`);
      }
    } catch (e) {
      console.log(`  SKIPPED ${stub.slug} after retries: ${e.message || e}`);
      failed.push(stub.slug);
    }
  }
  if (failed.length) console.log(`\nFailed (rerun with --only=${failed.join(',')}): ${failed.join(', ')}`);

  for (const { oldSize, newSize } of urlCache.values()) { totalOld += oldSize; totalNew += newSize; }
  console.log(`\n=== TOTAL: ${(totalOld/1024/1024).toFixed(1)}MB -> ${(totalNew/1024/1024).toFixed(1)}MB (${Math.round(100-100*totalNew/totalOld)}% smaller), ${urlCache.size} unique assets ===`);
}

run().catch(e => { console.error('FAILED:', e); process.exit(1); });
