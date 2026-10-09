<template>
  <section ref="sectionEl" class="w-full bg-white flex flex-col" style="height:85vh;min-height:520px;">

    <div
      class="px-5 md:px-[60px]"
      style="padding-top:calc(var(--nav-h) + 16px);padding-bottom:16px;opacity:0;transform:translateY(16px);transition:opacity 0.9s ease 0.1s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s;flex-shrink:0;"
      :style="visible ? {opacity:'1',transform:'translateY(0)'} : {}"
    >
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
        <div>
          <p class="label-xs text-oretto-ink/35 mb-3">{ Materials &amp; Care }</p>
          <h3 style="font-weight:400;font-size:clamp(22px,2.4vw,34px);letter-spacing:-0.04em;color:#111;">
            <span style="font-family:'Instrument Sans',sans-serif;">Material </span><em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;">as it is.</em>
          </h3>
        </div>
        <div class="gallery-arrows" style="display:flex;gap:8px;">
          <button class="nav-arrow" :class="{ disabled: offset === 0 }" aria-label="Previous" @click="prev">
            <svg width="16" height="16" viewBox="0 0 12 12" fill="none">
              <path d="M8 2L4 6l4 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <button class="nav-arrow" :class="{ disabled: offset >= gallery.length - 3 }" aria-label="Next" @click="next">
            <svg width="16" height="16" viewBox="0 0 12 12" fill="none">
              <path d="M4 2l4 4-4 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <div
      class="track-wrap"
      style="opacity:0;transition:opacity 0.9s ease 0.25s;"
      :style="visible ? {opacity:'1'} : {}"
    >
      <div
        class="track"
        :style="{ transform: `translateX(-${offset * 20}%)`, transition: sliding ? 'transform 0.65s cubic-bezier(0.16,1,0.3,1)' : 'none' }"
      >
        <div v-for="item in gallery" :key="item.title || item.src" class="gallery-card group">
          <img :src="item.src" :alt="item.title" loading="lazy" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
          <div class="card-overlay">
            <h4 class="card-title">{{ item.title }}</h4>
            <p class="card-desc">{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </div>

  </section>
</template>

<script setup lang="ts">
const product = inject<any>('furnitureProduct', null)

const defaultGallery = [
  { src: '/Image4.webp', title: 'Bouclé Comfort',  desc: 'Soft, textured loops that feel warm to the touch.\nDesigned for cozy lounging with a refined, modern finish.' },
  { src: '/Image1.webp', title: 'Natural Texture',  desc: 'Raw grain and organic weave — material that speaks\nbefore the piece is even touched.' },
  { src: '/Image5.webp', title: 'The Environment', desc: 'Furniture shaped by the space around it.\nEvery context considered, nothing left to chance.' },
  { src: '/Image8.webp', title: 'Walnut Grain',    desc: 'Rich tones drawn from solid walnut — warm,\nstructured, and built to age beautifully.' },
  { src: '/Image9.webp', title: 'Accent Detail',   desc: 'Precision in every edge. The small details\nthat define how a piece holds a room.' },
]
const gallery = computed(() =>
  product?.materialGallery?.length ? product.materialGallery : defaultGallery
)

const sectionEl = ref<HTMLElement | null>(null)
const visible   = ref(false)
const offset    = ref(0)
const sliding   = ref(false)

function prev() { if (offset.value <= 0) return; sliding.value = true; offset.value-- }
function next() { if (offset.value >= gallery.value.length - 3) return; sliding.value = true; offset.value++ }

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.04 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
  setTimeout(() => { visible.value = true }, 1400)
})
</script>

<style scoped>
.nav-arrow { width: 36px; height: 36px; border-radius: 50%; border: 1px solid rgba(17,17,17,0.14); background: transparent; display: flex; align-items: center; justify-content: center; cursor: pointer; color: #111; transition: background 0.2s, color 0.2s, border-color 0.2s, opacity 0.2s; }
.nav-arrow:hover { background: #111; color: #fff; border-color: #111; }
.nav-arrow.disabled { opacity: 0.25; cursor: default; pointer-events: none; }
.track-wrap { flex: 1; min-height: 0; overflow: hidden; position: relative; }
.track { display: flex; height: 100%; width: calc(5 / 3 * 100%); will-change: transform; }
.gallery-card { flex: 0 0 20%; position: relative; overflow: hidden; }
.card-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.18) 55%, transparent 100%); display: flex; flex-direction: column; justify-content: flex-end; padding: 28px 24px; opacity: 0; transition: opacity 0.4s ease; }
.gallery-card:hover .card-overlay { opacity: 1; }
.card-title { font-family: 'Instrument Sans', sans-serif; font-size: 18px; font-weight: 400; color: #fff; letter-spacing: -0.02em; margin-bottom: 8px; }
.card-desc { font-family: 'Instrument Sans', sans-serif; font-size: 12.5px; color: rgba(255,255,255,0.72); line-height: 1.65; letter-spacing: -0.01em; white-space: pre-line; }
/* Touch devices: no hover, so always show the caption */
@media (hover: none) { .card-overlay { opacity: 1; } }
/* Phones: native swipeable strip (scroll-snap) instead of the arrow carousel,
   so every card is reachable and the section sizes to its content */
@media (max-width: 639px) {
  section { height: auto !important; min-height: 0 !important; padding-bottom: 28px; }
  .gallery-arrows { display: none !important; }
  .track-wrap { flex: none; overflow-x: auto; overflow-y: hidden; scroll-snap-type: x mandatory; -webkit-overflow-scrolling: touch; scrollbar-width: none; }
  .track-wrap::-webkit-scrollbar { display: none; }
  .track { width: max-content; height: auto; gap: 12px; padding: 0 20px; transform: none !important; transition: none !important; }
  .gallery-card { flex: 0 0 78vw; aspect-ratio: 7 / 10; scroll-snap-align: center; border-radius: 4px; }
  .card-overlay { padding: 22px 18px; }
}
</style>
