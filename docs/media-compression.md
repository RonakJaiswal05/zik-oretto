# Compressing product media (images + video)

`scripts/compress-media.mjs` downloads every image/video referenced by furniture or
clothing products on production, re-encodes it, and re-uploads it via the real Admin
media API — updating each product's fields to point at the compressed file. It dedupes
by URL first, so a file reused across multiple fields or products (common — e.g.
`mainImage` and `craftImage` are often the same file) is only processed once.

- **Images**: PNG/JPEG → WebP via `sharp`, quality 82, capped at 2200px on the long
  edge (`fit: inside`, never upscales).
- **Video**: re-encoded with `ffmpeg` — `libx264 -crf 22 -preset slow`, scaled to a
  1920px cap, `+faststart` so playback can start before the full file downloads,
  audio re-encoded to AAC 128k.

CRF 22 is visually near-lossless for this kind of content — the size drop comes from
the source files being far more bitrate than they need (see results below), not from
throwing away visible quality.

## Running it

```bash
ADMIN_PASSWORD=xxxx node scripts/compress-media.mjs --type=clothing
ADMIN_PASSWORD=xxxx node scripts/compress-media.mjs --type=furniture
ADMIN_PASSWORD=xxxx node scripts/compress-media.mjs --type=furniture --only=celestia-sofa --dry-run
```

`--dry-run` downloads and compresses but never uploads or saves — use it to preview
savings before committing. `--only=slug1,slug2` scopes to specific products, useful for
resuming after a partial failure (see below).

**Requires** `ffmpeg` on PATH and `sharp` resolvable as a Node import. If `sharp` isn't
hoisted into the repo's root `node_modules` (pnpm's isolated layout usually doesn't put
it there since nothing at the root depends on it directly), create a junction:
```powershell
New-Item -ItemType Junction -Path "node_modules\sharp" -Target "node_modules\.pnpm\sharp@<version>\node_modules\sharp"
```

## Large downloads and transient failures

Videos are tens of MB and occasionally hit a socket error mid-download (`UND_ERR_SOCKET`
/ "other side closed"). The script retries each download up to 4 times with backoff, and
if a product still fails after that, it's skipped (not aborted) — the run prints a
`Failed (rerun with --only=...)` line at the end listing exactly which slugs to retry.
Nothing is corrupted by a failed run: a product's DB row is only updated after every one
of its assets compresses and uploads successfully.

## Results (2026-08-27)

| Batch | Before | After | Savings | Assets |
|---|---|---|---|---|
| Clothing (9 products) | ~500MB | ~56MB | ~89% | 93 unique files |
| Furniture (17 products) | 162.9MB | 69.5MB | 57% | 226 unique files |

Furniture's percentage is lower because most of its images were already reasonably
sized WebP from an earlier pass — clothing's were raw, uncompressed PNGs (1-4MB each)
straight out of the original asset zips, so converting those to WebP had far more room
to shrink (routinely 95%+ per image).

## For future uploads

New products created via `scripts/upload-clothing-oretto-editions.mjs` (or its furniture
equivalent, if one gets built) still upload raw files as-is — this script is a separate,
after-the-fact pass. Run it against any new batch once it's live to get the same
savings, or extend the upload script to call `sharp`/`ffmpeg` before the initial upload
so new products never need it in the first place.
