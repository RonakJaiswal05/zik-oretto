<template>
  <div class="w-full" style="overflow-x:clip;">
    <TheNavbar dark-top />

    <main class="bg-white">
      <header class="px-5 md:px-[60px] pt-32 md:pt-40 pb-10 md:pb-14">
        <h1
          class="text-oretto-ink"
          style="font-weight:400;letter-spacing:-0.04em;line-height:1.06;font-size:clamp(38px,4.5vw,62px);text-wrap:balance;"
        >
          <span style="font-family:'Instrument Sans',sans-serif;display:block;">{{ line1 }}</span>
          <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;display:block;">{{ line2 }}</em>
        </h1>
        <p class="legal-meta mt-5">Last updated {{ updated }}</p>
      </header>

      <div class="mx-5 md:mx-[60px]" style="border-top:1px solid rgba(17,17,17,0.08);" />

      <div class="px-5 md:px-[60px] pt-10 md:pt-16 pb-24 md:pb-32 md:grid md:grid-cols-12 md:gap-8">
        <!-- Contents: desktop only, it stays beside the text as you read -->
        <nav aria-label="On this page" class="hidden md:block md:col-span-3">
          <ol class="legal-toc">
            <li v-for="s in sections" :key="s.id">
              <a :href="`#${s.id}`" @click="jump($event, s.id)">{{ s.title }}</a>
            </li>
          </ol>
        </nav>

        <article class="legal-body md:col-start-5 md:col-span-7">
          <slot />
        </article>
      </div>
    </main>

    <TheFooter />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  line1:    string
  line2:    string
  /** e.g. "17 December 2026" */
  updated:  string
  /** Must match the ids of the <section> elements in the slot */
  sections: { id: string; title: string }[]
}>()

// The site scrolls through Lenis, so hand anchor jumps to it when it is running.
// Lenis already allows for the section's scroll-margin and the page's scroll-padding (the menu height).
function jump(e: MouseEvent, id: string) {
  const el = document.getElementById(id)
  if (!el) return
  e.preventDefault()
  const lenis = (window as any).__lenis
  if (lenis) lenis.scrollTo(el)
  else el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  history.replaceState(null, '', `#${id}`)
}
</script>

<style>
.legal-meta {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 13px;
  letter-spacing: -0.01em;
  color: rgba(17, 17, 17, 0.6);
}

.legal-toc {
  position: sticky;
  top: 120px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.legal-toc a {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 13px;
  letter-spacing: -0.01em;
  line-height: 1.4;
  color: rgba(17, 17, 17, 0.6);
  transition: color 0.2s ease;
}
.legal-toc a:hover { color: #111; }

.legal-body {
  max-width: 560px; /* about 70 characters a line at 15px */
  font-family: 'Instrument Sans', sans-serif;
  font-size: 15px;
  line-height: 1.75;
  letter-spacing: -0.01em;
  color: rgba(17, 17, 17, 0.72);
}
.legal-body section { scroll-margin-top: 40px; }
.legal-body section + section { margin-top: 52px; }
.legal-body h2 {
  font-size: 20px;
  font-weight: 400;
  line-height: 1.3;
  letter-spacing: -0.02em;
  color: #111;
  margin-bottom: 14px;
}
.legal-body p + p,
.legal-body p + ul,
.legal-body ul + p { margin-top: 14px; }
.legal-body strong { font-weight: 500; color: #111; }
.legal-body ul { display: flex; flex-direction: column; gap: 8px; }
.legal-body li { position: relative; padding-left: 20px; }
/* A short drawn rule as the bullet */
.legal-body li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.85em;
  width: 8px;
  height: 1px;
  background: rgba(17, 17, 17, 0.45);
}
.legal-body a {
  color: #111;
  text-decoration: underline;
  text-decoration-color: rgba(17, 17, 17, 0.3);
  text-underline-offset: 3px;
  transition: text-decoration-color 0.2s ease;
}
.legal-body a:hover { text-decoration-color: #111; }
</style>
