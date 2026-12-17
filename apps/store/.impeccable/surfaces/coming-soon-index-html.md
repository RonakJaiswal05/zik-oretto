---
version: 1
slug: "coming-soon-index-html"
primary_target: "coming-soon/index.html"
related_targets: []
---

# Surface brief: Coming Soon holding page

Scope: a single static page nginx serves to the public in place of the store while Oretto holds its launch; switched on and off on the server. Previewers with the private link see the real site.
Mode: Persuade (brand impression; no action asked).
Audience and job: someone who typed oretto.com or followed a link before launch; they should leave knowing what Oretto makes and that it is opening soon.
Content: the Oretto mark, seven real material photos with the material and product names from the client's own product pages, "Coming soon", "Quiet luxury. Enduring form.". No contact links, no launch date (both confirmed off for now; add email and Instagram when the client supplies them).
Constraints: one HTML file plus seven small WebP strips per breakpoint (fonts load from Google Fonts exactly as on the live site; self-hosting them needs font files downloaded, left for the user to approve); total under ~350 KB on desktop and ~150 KB on phones; no JavaScript needed to read it; noindex while it stands in for the site.
Unresolved: contact email (needs a working mailbox), Instagram handle.

## Direction contract

THESIS: Oretto announces itself through its materials: a sample book of seven real swatches from its own pieces, refusing the category default of a countdown, a logo on black, or a newsletter box.
OWN-WORLD: Oretto cream #EDECE9 ground, ink #262524 type, sage #778B6C only on the heading's italic "Coming soon." line; Instrument Sans tracked small caps for labels, Playfair Display italic for the brand line and product names; tall unframed photo strips on a 10px gutter; the Oretto mark in ink.
STORY: The visitor sees the mark, reads seven materials from real furniture and clothing, bouclé to brass and gabardine to satin, understands Oretto makes both, and learns the site opens soon. Nothing is asked of them.
FIRST VIEWPORT: Desktop 1440x900: mark centred near the top at about 110px wide; a band of seven equal strips, each about 160x470, centred, each labelled beneath with material in caps and product in italic; under the band one two-voice heading in the site's own hero pattern: "Quiet luxury, enduring form." in Instrument Sans, then "Coming soon." in sage Playfair italic, both at about 44px; no label above it. Phone and tablet (under 860px): the strips rotate into seven stacked horizontal bands in a centred column up to 560px wide, each label set beside its band (11px caps over photographs would not stay legible). No primary action.
FORM: Sample book, position 5 of 7 on the ordered list, seed:c578ce23d7fdcd22. Signature motion: on load the swatches are laid down left to right (upward clip reveal, 900ms ease-out with the photo settling from 1.08 scale over 1400ms, decelerating stagger 65ms down to 25ms per the polish pass), held until the photos load or 1.2s; the heading and labels never wait and rise from 0.6 opacity; on pointer hover a strip widens (500ms, 90ms intent delay). Reduced motion: no movement, only a 400ms opacity fade (gentler, not zero, per the polish pass).
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
