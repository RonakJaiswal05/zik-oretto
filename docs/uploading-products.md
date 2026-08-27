# Uploading products (clothing/furniture) through Admin

How we bulk-created the "Oretto Editions" clothing line, and how to repeat this for a
future batch. This always writes to the **production** database
(`oretto.testingmcs.com`) via the real Admin API — never to your local dev database.

## Why this way, and not the Admin UI by hand

The Admin UI's "Attach image/video" buttons open a file picker that browser automation
can't drive (browsers block scripts from setting a `<input type="file">` value). Clicking
through ~13 file uploads × 9 products by hand isn't practical either. Instead, this script
calls the **exact same backend endpoints** the Admin UI calls when you use those buttons:

1. `POST /api/admin/media/presign` — get a presigned B2 upload URL for one file
2. `PUT <presignedUrl>` — upload the file bytes straight to Backblaze B2
3. `POST /api/admin/media` — register the upload in the Admin media library
4. `POST /api/admin/clothing` (or `/api/admin/furniture`) — create the product row

Same auth (a real login, real `admin_token` cookie), same validation, same DB writes —
so this genuinely exercises the Admin, it's just driven over HTTP instead of clicks.

## What you need before running it

1. **Assets** — a zip of images (one subfolder per product) and a zip of hero videos
   (one `.mp4` per product, named after the product). Extract both somewhere, e.g.:
   ```bash
   unzip "Clothing Products.zip" -d scratch/clothing_images
   unzip "Clothing videos.zip"   -d scratch/clothing_videos
   ```
2. **Content** — a document (docx, sheet, whatever) with name, description, fabric,
   colour, cut, closure, and a short "material as it is" blurb per feature (5 of these
   map 1:1 onto the Material Gallery cards). Extract it to plain text if it's a `.docx`:
   ```bash
   pandoc -t markdown "Oretto Clothing.docx" > content.md
   # or, if pandoc isn't installed, unzip the .docx and strip XML tags from word/document.xml
   ```
3. **Production admin password** for `admin@oretto.com` (or whichever account) —
   never hardcode it in a script; pass it as an env var.

## The image-slot convention

Each product's image folder is expected to contain files named by pixel size. This
mapping comes straight from the client's **"Product Detail Page – Asset
Requirements.docx"** — don't improvise it from file sizes alone, as we did wrong the
first time (see "Corrections" below):

| File in folder | Goes to | Per the spec doc |
|---|---|---|
| `1920x1080.png` | Hero image (poster for the hero video, play-button thumbnail) | 1920×1080, 16:9, "dramatic cinematic" full-product shot |
| `1400 × 900 px.png` + `(2)` + `(3)` | Photo Gallery (3 slots) | 1400×900 landscape — Front / Side·Angle / Detail·Styled views |
| `700 × 1000 px.png` + `(2)(3)(4)(5)` | Material Gallery (5 slots) | 700×1000 portrait — fabric texture, stitching, surface/hardware detail |
| `1200 × 680 px.png` | Editorial/Lifestyle image | 1200×680 landscape — styled lifestyle shot |
| `1200 × 680 px (2).png` | Craft background image **and** Main product image (same file, reused) | *`craftImage`/`mainImage` aren't in the spec doc, but the client confirmed `mainImage` should be this same file as `craftImage`, not a leftover.* |
| `1.png`, `2.png`, `3.png` | *(not used — `1.png` is a tiny icon/swatch, not a real photo; `2.png`/`3.png` are used for the collection-page listing images instead, see below)* |

If a future batch names files differently, edit the `slots()` function in the script
rather than the product data.

### Corrections (2026-08-27)

The first pass swapped the portrait/landscape sets across sections — landscape 1400×900
went to Hero instead of Photo Gallery, portrait 700×1000 went to Photo Gallery/Editorial
instead of Material Gallery, etc. Caught after the client sent the Asset Requirements doc.
Fixed via `scripts/fix-clothing-image-mapping.mjs`, which re-pointed each product's image
fields at the already-uploaded B2 URLs (no re-upload needed — only the field assignment
was wrong, not the files themselves). If you're setting up a fresh batch, the table above
is already correct — you shouldn't need that fix script again.

Separately, `mainImage` went through two fixes after-the-fact, both via
`scripts/fix-main-image-clothing.mjs` (edited between runs) — first to the base
`1200 × 680 px.png` (same as `editorialImage`), then corrected again to the `(2)` variant
(same as `craftImage`) once the client clarified which one they meant. It started on the
`2.png` leftover, in case you're diffing against very early data. The `slots()` mapping
above already reflects the final, correct assignment for future batches.

## Collection-page listing images (hover swap)

`listingImage` / `listingLifestyleImage` are a separate pair of fields, shown only on the
`/clothing-collections` grid — not the product detail page. Hovering a card crossfades
from `listingImage` to `listingLifestyleImage`. This mirrors furniture's identical feature
(same field names, same CSS classes on the card). For this batch:
- `listingImage` reuses the already-uploaded `2.png` (same file as no other field, see
  table above — it's only used here now)
- `listingLifestyleImage` uses `3.png`, uploaded specifically for this (it wasn't part of
  the original 12-file `slots()` mapping, so `upload-clothing-oretto-editions.mjs` doesn't
  upload it automatically — set it manually per product, e.g. via
  `set-listing-images.mjs`-style script, or through Admin → Clothing → [product] → Images
  tab → "Listing lifestyle image").

## Running it

```bash
cd D:\Oretto
ADMIN_PASSWORD=xxxx node scripts/upload-clothing-oretto-editions.mjs --dry-run   # validate paths + login first
ADMIN_PASSWORD=xxxx node scripts/upload-clothing-oretto-editions.mjs            # for real
ADMIN_PASSWORD=xxxx node scripts/upload-clothing-oretto-editions.mjs --only=trench-lungo,top-piega   # just some
```

Env vars (see the top of the script for the full list): `ADMIN_BASE_URL`, `ADMIN_EMAIL`,
`ADMIN_PASSWORD` (required), `CLOTHING_IMAGES_DIR`, `CLOTHING_VIDEOS_DIR`.

The script is idempotent-ish per file (uploads are cached in-memory per run) but **not**
per product — running it twice for the same slug will hit the unique-slug constraint and
fail with a 409. Use `--only` to target just the new products in a follow-up batch, and
add their data to the `PRODUCTS` array first.

## Adding a new batch (e.g. a product that arrives later)

1. Drop its image folder into `CLOTHING_IMAGES_DIR` and its video into `CLOTHING_VIDEOS_DIR`.
2. Add an entry to the `PRODUCTS` array in the script — copy an existing entry as a
   template and fill in `name`, `slug`, `folder`, `video`, `description`, `fabric`,
   `colours`, `specs`, `materialGallery` (5 items), `editorialBody`, `craftHeading`,
   `craftBody`.
3. Run with `--only=<its-slug>`.

## Verifying it worked

```bash
curl -s https://oretto.testingmcs.com/api/clothing/<slug>
# or open https://oretto.testingmcs.com/clothing-detail/<slug> in a browser
# or log into https://oretto.testingmcs.com/admin -> Clothing -> the product
```

## What this batch actually did (2026-08-27)

Source: `Oretto Clothing.docx` (draft copy, "client to confirm" placeholders throughout)
+ `Clothing Products.zip` (9 image folders) + `Clothing videos.zip` (9 videos).

- Created a `clothing` category **"Oretto Editions"** — the docx's own placeholder
  collection name for every one of these pieces, pending a real name from the client.
- Created 9 products, all `published`: Cappotto Oliva, Trench Lungo, Top Piega, Blazer
  Fascia, Coord Fluida, Abito Asimmetria, Abito Onda, Bermuda Piega (its video shipped
  under the filename "Denim Pietra.mp4"), Body Balza (no video was provided for this one
  — hero image only).
- Skipped: **"Blazer Classico"** (described in the docx but no images or video were ever
  delivered for it) and **"Gonna Riga"** (a video exists but no images or copy — waiting
  on a separate zip).
- No numeric size range exists anywhere in the source doc — every product's copy ends
  with "Cut to your measure. Fitted at the atelier," so sizing was recorded as a spec row
  ("Sizing — Made to measure, fitted at the atelier") rather than an invented size chart.
- Bracketed/unconfirmed details in the source copy (unnamed lining fabric, unconfirmed
  rise measurement, etc.) were dropped rather than guessed at.
