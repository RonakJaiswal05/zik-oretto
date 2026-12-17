<template>
  <footer ref="footerEl" class="w-full" style="background:#ffffff;">

    <!-- Top rule -->
    <div
      style="height:1px;background:rgba(17,17,17,0.08);transform-origin:left;transform:scaleX(0);transition:transform 1.1s cubic-bezier(0.16,1,0.3,1) 0.1s;"
      :style="{ transform: revealed ? 'scaleX(1)' : 'scaleX(0)' }"
    />

    <!-- Main body -->
    <div class="px-5 md:px-[60px] pt-14 md:pt-20 pb-8 md:pb-10">

      <!-- Upper: Logo + tagline | Nav cols | Newsletter -->
      <div
        class="footer-grid"
        style="padding-bottom:48px;border-bottom:1px solid rgba(17,17,17,0.08);opacity:0;transform:translateY(16px);transition:opacity 0.9s ease 0.2s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.2s;"
        :style="revealed ? { opacity:'1', transform:'translateY(0)' } : {}"
      >

        <!-- Brand -->
        <div>
          <OrettoLogo class="h-9 w-auto mb-6" style="color:#111;" />
          <p style="font-family:'Instrument Sans',sans-serif;font-size:12px;color:rgba(17,17,17,0.42);line-height:1.85;letter-spacing:-0.01em;max-width:240px;">
            Oretto is a design atelier shaped by restraint, precision, and clarity. We create spaces and objects that feel inevitable, not made to impress, but to be understood.
          </p>
          <!-- Socials (only those with a profile URL) -->
          <div v-if="liveSocials.length" class="flex items-center gap-5 mt-7">
            <a v-for="s in liveSocials" :key="s.name" :href="s.href" target="_blank" rel="noopener" :aria-label="s.name" class="social-icon">
              <svg class="w-[14px] h-[14px]" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" v-html="s.icon" />
            </a>
          </div>
        </div>

        <!-- Nav columns -->
        <div class="flex gap-14">
          <div>
            <p class="col-label">Explore</p>
            <ul class="flex flex-col gap-3">
              <li v-for="l in live(exploreLinks)" :key="l.label">
                <NuxtLink :to="l.to" class="footer-link">{{ l.label }}</NuxtLink>
              </li>
            </ul>
          </div>
          <div>
            <p class="col-label">Studio</p>
            <ul class="flex flex-col gap-3">
              <li v-for="l in live(studioLinks)" :key="l.label">
                <NuxtLink :to="l.to" class="footer-link">{{ l.label }}</NuxtLink>
              </li>
            </ul>
          </div>
        </div>

        <!-- Newsletter -->
        <div>
          <p class="col-label">Stay informed</p>
          <p style="font-family:'Instrument Sans',sans-serif;font-size:12px;color:rgba(17,17,17,0.42);line-height:1.8;letter-spacing:-0.01em;margin-bottom:20px;">
            Occasional stories, new arrivals,<br/>and quiet updates.
          </p>
          <form class="flex" @submit.prevent>
            <input
              type="email"
              placeholder="Your email"
              class="newsletter-input"
            />
            <button type="submit" class="newsletter-btn">→</button>
          </form>
        </div>

      </div>

      <!-- Bottom bar -->
      <div
        class="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6"
        style="opacity:0;transition:opacity 0.8s ease 0.55s;"
        :style="{ opacity: revealed ? '1' : '0' }"
      >
        <p style="font-family:'Instrument Sans',sans-serif;font-size:10px;color:rgba(17,17,17,0.3);letter-spacing:0.1em;text-transform:uppercase;">
          © 2026 Oretto LLP
        </p>
        <div v-if="live(legalLinks).length" class="flex items-center gap-5">
          <NuxtLink v-for="l in live(legalLinks)" :key="l.label" :to="l.to" class="legal-link">{{ l.label }}</NuxtLink>
        </div>
      </div>

    </div>
  </footer>
</template>

<script setup lang="ts">
const footerEl = ref<HTMLElement | null>(null)
const revealed  = ref(false)

// A link with an empty `to` has no page yet and is not shown. Fill in the
// route once the page exists and it appears in the footer.
interface FooterLink { label: string; to: string }
const exploreLinks: FooterLink[] = [
  { label: 'Clothing',        to: '/clothing' },
  { label: 'Oretto Living',   to: '/oretto-living' },
  { label: 'Interior Design', to: '/interior-design' },
  { label: 'Furniture',       to: '/furniture' },
  { label: 'Experience',      to: '/experience' },
  { label: 'Accessories',  to: '' },
  { label: 'New Arrivals', to: '' },
]
const studioLinks: FooterLink[] = [
  { label: 'About Us',       to: '/about' },
  { label: 'Sustainability', to: '' },
  { label: 'Contact',        to: '/contact' },
  { label: 'Careers',        to: '' },
  { label: 'FAQs',           to: '' },
]
const legalLinks: FooterLink[] = [
  { label: 'Privacy',            to: '/privacy' },
  { label: 'Terms & Conditions', to: '/terms' },
]
const live = (links: FooterLink[]) => links.filter(l => l.to)

const socials = [
  {
    name: 'Instagram',
    href: '', // profile URL; the icon is hidden while empty
    icon: '<path d="M8 0C5.83 0 5.555.01 4.703.048 3.85.088 3.27.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.27.088 3.85.048 4.7.01 5.555 0 5.83 0 8c0 2.17.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.83 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.17 16 8c0-2.17-.01-2.445-.048-3.299-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z"/>',
  },
  {
    name: 'Pinterest',
    href: '', // profile URL; the icon is hidden while empty
    icon: '<path d="M8 0a8 8 0 0 0-2.915 15.452c-.07-.633-.134-1.606.027-2.297.146-.625.984-4.171.984-4.171s-.252-.504-.252-1.25c0-1.17.679-2.046 1.523-2.046.719 0 1.068.54 1.068 1.187 0 .723-.462 1.807-.7 2.812-.199.838.419 1.52 1.242 1.52 1.49 0 2.641-1.571 2.641-3.836 0-2.006-1.442-3.408-3.503-3.408-2.386 0-3.787 1.789-3.787 3.639 0 .721.277 1.492.623 1.914a.25.25 0 0 1 .058.239c-.063.262-.205.837-.233.953-.037.152-.125.184-.287.111-1.05-.489-1.706-2.026-1.706-3.26 0-2.65 1.927-5.085 5.558-5.085 2.916 0 5.183 2.077 5.183 4.852 0 2.894-1.825 5.222-4.358 5.222-.851 0-1.652-.443-1.926-.964l-.522 1.952c-.19.729-.698 1.641-1.039 2.194A8 8 0 1 0 8 0z"/>',
  },
  {
    name: 'X',
    href: '', // profile URL; the icon is hidden while empty
    icon: '<path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z"/>',
  },
]

const liveSocials = socials.filter(s => s.href)

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { revealed.value = true; obs.disconnect() } },
    { threshold: 0.08 }
  )
  if (footerEl.value) obs.observe(footerEl.value)
})
</script>

<style scoped>
.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
}
@media (min-width: 768px) {
  .footer-grid {
    grid-template-columns: 1.2fr 1fr 1fr;
    gap: 60px;
    align-items: start;
  }
}

.col-label {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 9px;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: rgba(17,17,17,0.3);
  margin-bottom: 18px;
}

.footer-link {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 12.5px;
  color: rgba(17,17,17,0.55);
  letter-spacing: -0.01em;
  text-decoration: none;
  transition: color 0.2s;
  display: inline-block;
}
.footer-link:hover { color: #111; }

.social-icon {
  color: rgba(17,17,17,0.3);
  transition: color 0.2s, transform 0.2s;
  display: inline-flex;
}
.social-icon:hover {
  color: #111;
  transform: translateY(-2px);
}

/* Newsletter */
.newsletter-input {
  flex: 1;
  background: transparent;
  border: none;
  border-bottom: 1px solid rgba(17,17,17,0.2);
  color: #111;
  padding: 8px 0;
  font-family: 'Instrument Sans', sans-serif;
  font-size: 12px;
  letter-spacing: -0.01em;
  outline: none;
  min-width: 0;
  transition: border-color 0.2s;
}
.newsletter-input::placeholder { color: rgba(17,17,17,0.28); }
.newsletter-input:focus { border-color: #111; }

.newsletter-btn {
  background: none;
  border: none;
  border-bottom: 1px solid rgba(17,17,17,0.2);
  color: rgba(17,17,17,0.45);
  padding: 8px 4px 8px 12px;
  font-size: 14px;
  cursor: pointer;
  transition: color 0.2s;
  flex-shrink: 0;
}
.newsletter-btn:hover { color: #111; }

.legal-link {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 10px;
  color: rgba(17,17,17,0.3);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  transition: color 0.2s;
}
.legal-link:hover { color: rgba(17,17,17,0.65); }

/* mobile-type */
@media (max-width: 767px) {
  .col-label { font-size: 11px; }
  .legal-link { font-size: 11px; }
}
</style>
