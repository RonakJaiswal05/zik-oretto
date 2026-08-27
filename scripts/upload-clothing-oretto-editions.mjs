// Uploads Oretto clothing products (the "Oretto Editions" drop) to the PRODUCTION admin
// (oretto.testingmcs.com) via the real Admin HTTP API — same endpoints the Admin UI calls:
// media presign -> B2 PUT -> media register -> clothing create.
//
// This is the exact script used to create the first 9 "Oretto Editions" clothing products
// from `Oretto Clothing.docx` + `Clothing Products.zip` + `Clothing videos.zip`.
// See docs/uploading-products.md for the full walkthrough and how to adapt this for a new batch.
//
// Usage:
//   ADMIN_PASSWORD=xxxx node scripts/upload-clothing-oretto-editions.mjs [--only=slug1,slug2] [--dry-run]
//
// Required env vars:
//   ADMIN_PASSWORD          password for ADMIN_EMAIL on the target admin
// Optional env vars:
//   ADMIN_BASE_URL          default: https://oretto.testingmcs.com
//   ADMIN_EMAIL             default: admin@oretto.com
//   CLOTHING_IMAGES_DIR     default: ./scratch/clothing_images  (extracted "Clothing Products.zip")
//   CLOTHING_VIDEOS_DIR     default: ./scratch/clothing_videos  (extracted "Clothing videos.zip")

import { readFileSync, statSync } from 'fs';
import { join } from 'path';

const BASE = process.env.ADMIN_BASE_URL ?? 'https://oretto.testingmcs.com';
const IMG_ROOT = process.env.CLOTHING_IMAGES_DIR ?? join(process.cwd(), 'scratch/clothing_images');
const VID_ROOT = process.env.CLOTHING_VIDEOS_DIR ?? join(process.cwd(), 'scratch/clothing_videos');

const EMAIL = process.env.ADMIN_EMAIL ?? 'admin@oretto.com';
const PASSWORD = process.env.ADMIN_PASSWORD;

if (!PASSWORD) {
  console.error('Missing ADMIN_PASSWORD env var. Usage: ADMIN_PASSWORD=xxxx node scripts/upload-clothing-oretto-editions.mjs');
  process.exit(1);
}

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const onlyArg = args.find(a => a.startsWith('--only='));
const only = onlyArg ? onlyArg.split('=')[1].split(',') : null;

// ── Product definitions ──────────────────────────────────────────────────────
// imageSlot -> filename within the product's image folder
// Per the client's "Product Detail Page – Asset Requirements.docx":
//   heroImage (hero video poster)  -> 1920x1080, 16:9 landscape, dramatic full-product shot
//   Photo Gallery (3)              -> 1400x900, landscape, front/side/detail views
//   Material Gallery (5)           -> 700x1000, 3:4 portrait, fabric/stitching/detail close-ups
//   Editorial/Lifestyle image      -> 1200x680, landscape, styled lifestyle shot
// mainImage isn't covered by that spec doc either, but the client confirmed it should also be
// 1200x680 (same file reused as editorialImage) rather than a leftover file.
// craftImage still isn't spec'd — 1200x680 (2) is a reasonable leftover, not a confirmed requirement.
function slots(folder) {
  return {
    heroImage:      `${folder}/1920x1080.png`,
    editorialImage: `${folder}/1200 × 680 px.png`,
    mainImage:      `${folder}/1200 × 680 px.png`,
    craftImage:     `${folder}/1200 × 680 px (2).png`,
    gallery: [
      `${folder}/1400 × 900 px.png`,
      `${folder}/1400 × 900 px (2).png`,
      `${folder}/1400 × 900 px (3).png`,
    ],
    materials: [
      `${folder}/700 × 1000 px.png`,
      `${folder}/700 × 1000 px (2).png`,
      `${folder}/700 × 1000 px (3).png`,
      `${folder}/700 × 1000 px (4).png`,
      `${folder}/700 × 1000 px (5).png`,
    ],
  };
}

const SIZING_SPEC = { label: 'Sizing', value: 'Made to measure, fitted at the atelier' };
const COLLECTION = 'Oretto Editions';

const PRODUCTS = [
  {
    name: 'The Cappotto Oliva', slug: 'cappotto-oliva',
    folder: '_The Cappotto Oliva', video: 'The Cappotto Oliva.mp4',
    description: 'A long leather coat that falls straight from the shoulder. The collar stands on its own. Closures stay hidden. It ends near the knee.',
    fabric: 'Soft lambskin, semi-matte finish',
    colours: [{ name: 'Dark olive green', hex: '#556B2F' }],
    specs: [
      { label: 'Fabric', value: 'Soft lambskin, semi-matte finish' },
      { label: 'Colour', value: 'Dark olive green' },
      { label: 'Cut', value: 'Oversized, high standing collar' },
      { label: 'Lining', value: 'Fully lined' },
      { label: 'Closure', value: 'Concealed placket, tone-on-tone snaps' },
      SIZING_SPEC,
    ],
    materialGallery: [
      { title: 'Olive Leather', desc: 'Soft and fluid, it falls rather than holds. The semi-matte surface keeps light off the shoulders.' },
      { title: 'Standing Collar', desc: 'Built with an extended overlap, the collar rises and stays upright without support or stiffening.' },
      { title: 'Concealed Placket', desc: 'Snap buttons sit behind a covered front. From the outside the coat reads as an unbroken panel.' },
      { title: 'Panel Cutlines', desc: 'Vertical and horizontal seams divide the body. They shape the coat and are the only visible structure.' },
      { title: 'Structured Cuffs', desc: 'Wide sleeves gather into firm cuffs. Double topstitching, worked tone-on-tone, closes each end.' },
    ],
    editorialHeading: 'The Thought Behind It',
    editorialBody: 'Every fastening was moved out of sight. Panel lines carry the shape instead of seams on display. Volume was left generous on purpose.',
    craftLabel: 'Craftsmanship', craftHeading: 'Cut, lined, closed.',
    craftBody: 'Skins are matched by hand for grain and weight. Every stitch and snap is executed in the base tone. Finishings are worked from the inside so nothing shows.',
    craftCta: 'Book Fitting',
  },
  {
    name: 'The Trench Lungo', slug: 'trench-lungo',
    folder: 'The Trench Lungo', video: 'The Trench Lungo.mp4',
    description: 'A trench cut long enough to move with the walk. Double-breasted, wide lapel, sleeves that flare and fasten. Rain runs off it. Everything else stays as it was.',
    fabric: 'Waterproof gabardine nylon',
    colours: [{ name: 'Beige', hex: '#D8C7A1' }],
    specs: [
      { label: 'Fabric', value: 'Waterproof gabardine nylon' },
      { label: 'Colour', value: 'Beige' },
      { label: 'Cut', value: 'Double-breasted, floor length' },
      { label: 'Lining', value: 'Fully lined, internal pocket' },
      { label: 'Closure', value: 'Brown branded buttons, sleeve tabs' },
      SIZING_SPEC,
    ],
    materialGallery: [
      { title: 'Gabardine Nylon', desc: 'Tightly woven and water-shedding. It holds a crease at the lapel but falls loose through the body.' },
      { title: 'Flared Sleeves', desc: 'Each sleeve widens toward the wrist, then gathers into a pleated flare below the tab.' },
      { title: 'Sleeve Tabs', desc: 'A buckled strap sits above each cuff. It narrows the opening or leaves it wide.' },
      { title: 'Branded Buttons', desc: 'Brown four-hole buttons carry the Oretto mark. They sit in two rows across the front.' },
      { title: 'Shoulder Epaulettes', desc: 'Applied straps run from shoulder seam to collar. Flat, buttoned down, squaring the line.' },
    ],
    editorialHeading: 'The Thought Behind It',
    editorialBody: 'The proportions were extended rather than redrawn. Length was added at the hem, width at the sleeve. The rest is the coat as it has always been.',
    craftLabel: 'Craftsmanship', craftHeading: 'Woven, sealed, lined.',
    craftBody: 'Gabardine is cut on grain so the coat hangs true at full length. Seams are finished clean inside. Every stitch and zip is worked tone-on-tone.',
    craftCta: 'Book Fitting',
  },
  {
    name: 'The Top Piega', slug: 'top-piega',
    folder: 'The Top Piega', video: 'The Top Piega.mp4',
    description: 'A cropped top in cady satin, drawn in at the left. The back stays flat. The gather sits low on the hip and moves when you do.',
    fabric: 'Cady satin',
    colours: [{ name: 'Bordeaux', hex: '#6B2737' }, { name: 'Dark brown', hex: '#3B2A20' }],
    specs: [
      { label: 'Fabric', value: 'Cady satin' },
      { label: 'Colour', value: 'Bordeaux, dark brown' },
      { label: 'Cut', value: 'Crew neck, cropped, regular fit' },
      { label: 'Lining', value: 'Unlined' },
      { label: 'Closure', value: '15 cm invisible zip, centre back' },
      SIZING_SPEC,
    ],
    materialGallery: [
      { title: 'Cady Satin', desc: 'Weighted and matte on the reverse. It holds a fold without stiffening and returns to shape.' },
      { title: 'Left Drape', desc: 'Fabric is gathered at the front hip on one side only. The pleats fall diagonally toward the waist.' },
      { title: 'Flared Sleeves', desc: 'Short sleeves open four centimetres at the hem. Enough to lift away from the arm.' },
      { title: 'Clean Back', desc: 'No gathering, no seaming. A single flat panel with an invisible zip down the centre.' },
      { title: 'Finished Hem', desc: 'Two centimetres, turned and stitched. No elastic, no band — the hem simply stops.' },
    ],
    editorialHeading: 'The Thought Behind It',
    editorialBody: 'Only one side was touched. Symmetry was rejected early. What remains is a plain top with a single deliberate fault.',
    craftLabel: 'Craftsmanship', craftHeading: 'Draped, pinned, sewn.',
    craftBody: 'The gather is set on the stand, not by pattern. Each piece is pinned by hand until the folds fall the same way. Stitching and zip are worked in the base tone.',
    craftCta: 'Book Fitting',
  },
  {
    name: 'The Blazer Fascia', slug: 'blazer-fascia',
    folder: 'The Blazer Fascia', video: 'The Blazer Fascia.mp4',
    description: 'A tailored jacket in wine wool that crosses at the front. A belt draws it closed at the hip. Peak lapels, long sleeves. Nothing fastens at the centre.',
    fabric: 'Lightweight fluid wool',
    colours: [{ name: 'Dark wine', hex: '#5B1A2B' }],
    specs: [
      { label: 'Fabric', value: 'Lightweight fluid wool' },
      { label: 'Colour', value: 'Dark wine' },
      { label: 'Cut', value: 'Wrap front, regular fit, standard length' },
      { label: 'Lining', value: 'Fully lined' },
      { label: 'Closure', value: 'Side belt, engraved Oretto D-ring' },
      SIZING_SPEC,
    ],
    materialGallery: [
      { title: 'Fluid Wool', desc: 'Light in weight and soft in fall. It drapes across the body instead of holding a tailored edge.' },
      { title: 'Wrap Front', desc: 'One panel crosses the other and stays there. The overlap creates the diagonal down the chest.' },
      { title: 'D-Ring Belt', desc: 'A self-fabric belt threads through an engraved Oretto ring at the hip. Pull it and the wrap holds.' },
      { title: 'Peak Lapels', desc: 'Cut sharp and pointed upward. They give the soft cloth its only hard line.' },
      { title: 'Welt Pockets', desc: 'One at the chest, two at the hips. Set flat into the cloth, without flaps.' },
    ],
    editorialHeading: 'The Thought Behind It',
    editorialBody: 'The closure was moved off centre and everything followed. The front drapes rather than buttons. The belt does the work a row of buttons would.',
    craftLabel: 'Craftsmanship', craftHeading: 'Wrapped, lined, ringed.',
    craftBody: 'The overlap is set on the stand so the drape falls the same on every piece.',
    craftCta: 'Book Fitting',
  },
  {
    name: 'The Coord Fluida', slug: 'coord-fluida',
    folder: 'The Coord Fluida', video: 'The Coord Fluida.mp4',
    description: 'A two-piece in light denim. The top ties at each shoulder. The skirt falls long and drops unevenly at the hem. Denim, but nothing rigid about it.',
    fabric: 'Lightweight cotton denim with elastane',
    colours: [{ name: 'Light blue', hex: '#A9C4D8' }],
    specs: [
      { label: 'Fabric', value: 'Lightweight cotton denim with elastane' },
      { label: 'Colour', value: 'Light blue' },
      { label: 'Top', value: 'V neck front and back, tie straps' },
      { label: 'Skirt', value: 'Asymmetric hem, long' },
      { label: 'Closure', value: 'Invisible side zip, both pieces' },
      SIZING_SPEC,
    ],
    materialGallery: [
      { title: 'Stretch Denim', desc: 'Cotton blended with elastane. Soft to the touch and light enough to fall rather than hold.' },
      { title: 'Tie Straps', desc: 'Thin ties knot at each shoulder. The neckline sits where you set it, front and back.' },
      { title: 'Asymmetric Hem', desc: 'The skirt drops at four points. It swings wide and settles unevenly when you stop.' },
      { title: 'Invisible Zips', desc: 'Both pieces close at the side seam. Nothing interrupts the line of the denim.' },
      { title: 'Inner Lining', desc: 'Soft-touch lining sits behind the top. It gives the bodice shape without adding stiffness.' },
    ],
    editorialHeading: 'The Thought Behind It',
    editorialBody: 'Denim was chosen and then treated as though it were not denim. Weight was taken out, structure removed. Only the movement was kept.',
    craftLabel: 'Craftsmanship', craftHeading: 'Cut, panelled, hemmed.',
    craftBody: 'The skirt is built from shaped panels so the fall is uneven by design, not by cutting. Hems are finished with invisible stitching. Double stitching holds the bodice.',
    craftCta: 'Book Fitting',
  },
  {
    name: 'The Abito Asimmetria', slug: 'abito-asimmetria',
    folder: 'The Abito Asimmetria', video: 'The Abito Asimmetria.mp4',
    description: 'A floor-length gown in dark brown satin. One shoulder is covered and sleeved. The other carries a thin strap. The hem opens at the ankle.',
    fabric: 'Cady satin',
    colours: [{ name: 'Dark brown', hex: '#3B2A20' }],
    specs: [
      { label: 'Fabric', value: 'Cady satin' },
      { label: 'Colour', value: 'Dark brown' },
      { label: 'Cut', value: 'Asymmetric one-sleeve, floor length' },
      { label: 'Closure', value: 'Invisible zip, tone-on-tone' },
      SIZING_SPEC,
    ],
    materialGallery: [
      { title: 'Cady Satin', desc: 'Weighted and low in shine. It skims the body through the waist, then releases at the calf.' },
      { title: 'Diagonal Drape', desc: 'Fabric crosses from the covered shoulder to the opposite hip, gathering where the two sides meet.' },
      { title: 'Long Sleeve', desc: 'Cut narrow and finished at the wrist. It closes one half of the dress completely.' },
      { title: 'Logo Strap', desc: 'A thin strap holds the bare shoulder, marked with the gold Oretto rings at the front.' },
      { title: 'Flared Hem', desc: 'The column widens below the knee. Just enough movement to break the straight line.' },
    ],
    editorialHeading: 'The Thought Behind It',
    editorialBody: 'The two sides were never meant to match. One is drawn across the body, the other left bare. The gold mark is the only ornament.',
    craftLabel: 'Craftsmanship', craftHeading: 'Crossed, gathered, hemmed.',
    craftBody: 'The diagonal is set on the stand so the gathers fall evenly from shoulder to hip. The hem is levelled on the body, not on the table.',
    craftCta: 'Book Fitting',
  },
  {
    name: 'The Abito Onda', slug: 'abito-onda',
    folder: 'The Abito Onda', video: 'The Abito Onda.mp4',
    description: 'A strapless column in dark blue satin. The front carries a single drape from shoulder to hip. It falls to the ankle. The back is left plain.',
    fabric: 'Cady satin',
    colours: [{ name: 'Dark blue', hex: '#1B2A4A' }],
    specs: [
      { label: 'Fabric', value: 'Cady satin' },
      { label: 'Colour', value: 'Dark blue' },
      { label: 'Cut', value: 'Strapless sheath, ankle length' },
      { label: 'Closure', value: 'Invisible zip, centre back' },
      SIZING_SPEC,
    ],
    materialGallery: [
      { title: 'Cady Satin', desc: 'Heavy enough to hang straight, soft enough to fold. It carries a low shine that shifts with the walk.' },
      { title: 'Front Drape', desc: 'Gathered at the left hip, the fabric radiates upward across the bust. One continuous piece, no seam breaks.' },
      { title: 'Bust Darts', desc: 'Concealed shaping holds the strapless line. They do the structural work so no boning is needed.' },
      { title: 'Back Slit', desc: 'A vertical opening at the centre back hem. It releases the column just enough to walk.' },
      { title: 'Invisible Zip', desc: 'Set into the centre back seam and worked in the base tone. Closed, the panel reads unbroken.' },
    ],
    editorialHeading: 'The Thought Behind It',
    editorialBody: 'The drape is not applied. It is the garment, folded and caught along one seam. Nothing detaches, nothing opens.',
    craftLabel: 'Craftsmanship', craftHeading: 'Draped, caught, closed.',
    craftBody: 'The panel is folded on the stand until the fall reads correctly, then attached from inside along the side seam. No gaps, no visible join.',
    craftCta: 'Book Fitting',
  },
  {
    name: 'The Bermuda Piega', slug: 'bermuda-piega',
    folder: 'The Bermuda Piega', video: 'The Denim Pietra.mp4',
    description: 'Wide denim shorts in dark brown, cut to the knee. A crease runs front and back. Pockets sit flat and closed. The volume is deliberate.',
    fabric: '100% cotton denim',
    colours: [{ name: 'Dark brown', hex: '#3B2A20' }],
    specs: [
      { label: 'Fabric', value: '100% cotton denim' },
      { label: 'Colour', value: 'Dark brown' },
      { label: 'Cut', value: 'Oversized baggy, knee length' },
      { label: 'Waistband', value: 'Belt loops' },
      { label: 'Closure', value: 'Branded shank button' },
      SIZING_SPEC,
    ],
    materialGallery: [
      { title: 'Cotton Denim', desc: 'Pure cotton, no stretch. It takes the crease and holds it, softening only where the leg bends.' },
      { title: 'Pressed Crease', desc: 'A single line runs down the front and back of each leg. It is what separates these from ordinary shorts.' },
      { title: 'Welt Pockets', desc: 'Closed at the back, welted at the side. Nothing gapes and nothing is visible from outside.' },
      { title: 'Branded Button', desc: 'A metal shank closes the waist, struck with the Oretto mark. The finish darkens with wear.' },
      { title: 'Deep Hem', desc: 'Three centimetres, turned and pressed. It gives the leg opening enough weight to hang straight.' },
    ],
    editorialHeading: 'The Thought Behind It',
    editorialBody: 'Denim was given the treatment usually reserved for trousers. A crease was pressed in. Pockets were shut. The result reads as tailoring in the wrong cloth.',
    craftLabel: 'Craftsmanship', craftHeading: 'Cut, creased, set.',
    craftBody: 'Panels are assembled before the crease is pressed in, so the line runs true from waistband to hem. Pocket bags are cotton, cut and finished inside.',
    craftCta: 'Book Fitting',
  },
  {
    name: 'The Body Balza', slug: 'body-balza',
    folder: 'The Body Balza', video: null,
    description: 'A jersey bodysuit in dark wine. The neckline sits below the shoulder with a ruffle across it. Sleeves run long and flare at the wrist. The rest holds close.',
    fabric: 'Stretch jersey',
    colours: [{ name: 'Dark wine', hex: '#5B1A2B' }],
    specs: [
      { label: 'Fabric', value: 'Stretch jersey' },
      { label: 'Colour', value: 'Dark wine' },
      { label: 'Cut', value: 'Boat neck, off-shoulder, close fitting' },
      { label: 'Sleeve', value: 'Long, flared cuff' },
      { label: 'Closure', value: '30 cm invisible zip, centre back' },
      SIZING_SPEC,
    ],
    materialGallery: [
      { title: 'Stretch Jersey', desc: 'Smooth and recovering. It follows the body without gathering and returns to shape after wear.' },
      { title: 'Neckline Ruffle', desc: 'A single tier runs the full circumference. It softens the neckline and gives the shoulder line weight.' },
      { title: 'Flared Cuffs', desc: 'Sleeves narrow through the arm, then open at the wrist. The flare falls over the hand.' },
      { title: 'Bodysuit Base', desc: 'High-cut at the leg and clean-finished throughout. It holds the line under anything worn over it.' },
      { title: 'Invisible Zip', desc: 'Thirty centimetres at the centre back, set into the seam. The jersey reads unbroken when closed.' },
    ],
    editorialHeading: 'The Thought Behind It',
    editorialBody: 'One line was chosen and everything built around it. The ruffle marks where the shoulder ends. Below that, nothing interrupts.',
    craftLabel: 'Craftsmanship', craftHeading: 'Cut, eased, tested.',
    craftBody: 'Jersey is cut with the stretch running across the body. Seams are eased so they give without splitting. Each piece is checked for recovery before it leaves.',
    craftCta: 'Book Fitting',
  },
];

// ── HTTP helpers ──────────────────────────────────────────────────────────────
let cookie = '';

async function login() {
  const res = await fetch(`${BASE}/api/admin/auth/login`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email: EMAIL, password: PASSWORD }),
  });
  if (!res.ok) throw new Error(`Login failed: ${res.status} ${await res.text()}`);
  const setCookie = res.headers.get('set-cookie');
  cookie = setCookie.split(';')[0];
  console.log('Logged in. Cookie acquired.');
}

async function api(path, opts = {}) {
  const res = await fetch(`${BASE}${path}`, {
    ...opts,
    headers: { 'content-type': 'application/json', cookie, ...(opts.headers || {}) },
  });
  if (!res.ok) throw new Error(`${opts.method || 'GET'} ${path} -> ${res.status}: ${await res.text()}`);
  return res.json();
}

function mimeFor(filePath) {
  if (filePath.endsWith('.mp4')) return 'video/mp4';
  if (filePath.endsWith('.png')) return 'image/png';
  if (filePath.endsWith('.jpg') || filePath.endsWith('.jpeg')) return 'image/jpeg';
  return 'application/octet-stream';
}

const uploadCache = new Map();

async function uploadFile(filePath) {
  if (uploadCache.has(filePath)) return uploadCache.get(filePath);
  const buf = readFileSync(filePath);
  const size = statSync(filePath).size;
  const filename = filePath.split(/[\\/]/).pop();
  const mimeType = mimeFor(filePath);

  if (dryRun) {
    const fake = `[dry-run:${filename}]`;
    uploadCache.set(filePath, fake);
    return fake;
  }

  const { presignedUrl, key, publicUrl } = await api('/api/admin/media/presign', {
    method: 'POST',
    body: JSON.stringify({ filename, mimeType, size }),
  });

  const putRes = await fetch(presignedUrl, { method: 'PUT', headers: { 'content-type': mimeType }, body: buf });
  if (!putRes.ok) throw new Error(`B2 PUT failed for ${filename}: ${putRes.status} ${await putRes.text()}`);

  await api('/api/admin/media', {
    method: 'POST',
    body: JSON.stringify({ filename, b2Key: key, b2Url: publicUrl, size, mimeType }),
  });

  console.log(`  uploaded ${filename} (${(size / 1024 / 1024).toFixed(2)} MB) -> ${publicUrl}`);
  uploadCache.set(filePath, publicUrl);
  return publicUrl;
}

// ── Category ──────────────────────────────────────────────────────────────────
async function ensureCategory() {
  const existing = await api('/api/admin/categories');
  const found = existing.find(c => c.type === 'clothing' && c.name === COLLECTION);
  if (found) { console.log(`Category "${COLLECTION}" already exists (id ${found.id})`); return found.id; }
  if (dryRun) { console.log('[dry-run] would create category', COLLECTION); return -1; }
  const cat = await api('/api/admin/categories', {
    method: 'POST',
    body: JSON.stringify({ name: COLLECTION, slug: 'oretto-editions', type: 'clothing', description: '', displayOrder: 0 }),
  });
  console.log(`Created category "${COLLECTION}" (id ${cat.id})`);
  return cat.id;
}

// ── Main ──────────────────────────────────────────────────────────────────────
async function run() {
  await login();
  const categoryId = await ensureCategory();

  const list = only ? PRODUCTS.filter(p => only.includes(p.slug)) : PRODUCTS;

  for (const p of list) {
    console.log(`\n=== ${p.name} (${p.slug}) ===`);
    const s = slots(join(IMG_ROOT, p.folder));

    const heroImage      = await uploadFile(s.heroImage);
    const craftImage     = await uploadFile(s.craftImage);
    const mainImage      = await uploadFile(s.mainImage);
    const editorialImage = await uploadFile(s.editorialImage);
    const gallery         = [];
    for (const g of s.gallery) gallery.push(await uploadFile(g));
    const materialsImgs  = [];
    for (const m of s.materials) materialsImgs.push(await uploadFile(m));

    let heroVideo = null;
    if (p.video) {
      heroVideo = await uploadFile(join(VID_ROOT, p.video));
    }

    const photoGallery = gallery.map((src, i) => ({ src, label: `${p.name} — photo ${i + 1}` }));
    const materialGallery = p.materialGallery.map((m, i) => ({ src: materialsImgs[i], title: m.title, desc: m.desc }));

    const body = {
      name: p.name,
      slug: p.slug,
      status: 'published',
      categoryId: categoryId > 0 ? categoryId : null,
      collectionLabel: COLLECTION,
      description: p.description,
      fabric: p.fabric,
      origin: '',
      colours: p.colours,
      heroImage, heroVideo, mainImage,
      photoGallery, materialGallery,
      specs: p.specs,
      editorialImage,
      editorialHeading: p.editorialHeading,
      editorialBody: p.editorialBody,
      editorialLink: '',
      craftImage,
      craftLabel: p.craftLabel,
      craftHeading: p.craftHeading,
      craftBody: p.craftBody,
      craftCta: p.craftCta,
      relatedIds: [],
    };

    if (dryRun) {
      console.log('[dry-run] would POST /api/admin/clothing with body for', p.slug);
      continue;
    }

    const created = await api('/api/admin/clothing', { method: 'POST', body: JSON.stringify(body) });
    console.log(`Created clothing product id=${created.id} slug=${created.slug}`);
  }

  console.log('\nDone.');
}

run().catch(e => { console.error('FAILED:', e); process.exit(1); });
