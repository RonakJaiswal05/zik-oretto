// Sets mainImage to the "1200 x 680 px (2).png" file — same URL already used for craftImage
// on each product (reuse, no re-upload needed).

const BASE = process.env.ADMIN_BASE_URL ?? 'https://oretto.testingmcs.com';
const EMAIL = process.env.ADMIN_EMAIL ?? 'admin@oretto.com';
const PASSWORD = process.env.ADMIN_PASSWORD;
if (!PASSWORD) { console.error('Missing ADMIN_PASSWORD'); process.exit(1); }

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

  for (const stub of all) {
    const current = await api(`/api/admin/clothing/${stub.id}`);
    if (!current.craftImage) { console.log(`SKIP ${stub.slug}: no craftImage`); continue; }
    if (current.mainImage === current.craftImage) { console.log(`OK ${stub.slug}: already matches`); continue; }

    const body = { ...current, mainImage: current.craftImage };
    delete body.id; delete body.createdAt; delete body.updatedAt;
    await api(`/api/admin/clothing/${stub.id}`, { method: 'PUT', body: JSON.stringify(body) });
    console.log(`Fixed mainImage for ${stub.slug} (id ${stub.id}) -> ${current.craftImage}`);
  }
  console.log('\nDone.');
}

run().catch(e => { console.error('FAILED:', e); process.exit(1); });
