# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Not yet confirmed with the client. The site's own copy addresses people "who already know": visitors looking for considered furniture, interiors and clothing, many of whom are invited to book a consultation (BookConsultationModal). An earlier description ("a studio designing furniture, interiors and clothing, where clients book a consultation rather than buy online") was marked "not quite" by the agency; the correction is still open.

## Product Purpose
Oretto's website (oretto.com) presents two collections, furniture and clothing, plus editorial "experience" pages, an about story and a contact page. Products and page content are managed in the admin panel (admin.oretto.com).

## Capabilities and Constraints
- Nuxt 3 SSR store (`apps/store`) and admin (`apps/admin`) on a Namecheap VPS behind nginx; media is served by nginx from `/media/`.
- The production CPU cannot run sharp, so images are served as uploaded (`IMAGE_PROVIDER=none`); every raster must be optimised before upload.
- Visitors are mostly in India while the server is in California (~250 ms round trip): keep pages light and requests few.
- Open: no working mailbox exists for oretto.com yet (the site shows hello@oretto.com); no confirmed Instagram handle; phone and WhatsApp settings are empty.

## Brand Commitments
- Name and mark: the Oretto logo SVG (`public/oretto-logo.svg`, also inlined in `components/OrettoLogo.vue` and `components/AppPreloader.vue`).
- Existing brand lines, safe to reuse: "Quiet luxury. Enduring form.", "Defined by timeless design and quiet luxury.", "We were never here to convince you. You already knew.", "Since 2020 — Oretto Studio".
- Voice: spare, confident, never salesy; short declarative lines.

## Evidence on Hand
- Product photography and videos in the admin media library (`/media/uploads/...`) and `apps/store/public/`.
- No testimonials, press, prices or launch date have been supplied: do not invent them.

## Product Principles
1. Say less: every line on a page should be one the brand already stands behind.
2. The work (pieces, materials, spaces) carries the persuasion, not adjectives.
3. Calm over clever: motion and interaction stay unhurried and optional.
4. Fast everywhere, especially on mobile data in India.
