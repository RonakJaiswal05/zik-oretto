<template>
  <section
    ref="sectionEl"
    class="hero-slider"
    @mousemove="onMouseMove"
    @mouseleave="onMouseLeave"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onTouchEnd"
    @click="onClick"
  >
    <!-- Slides -->
    <div
      v-for="(slide, i) in slides"
      :key="i"
      class="slide"
      :class="{ 'slide--active': i === current }"
    >
      <!-- Only the visible slide autoplays; hidden slides don't download until shown -->
      <video
        v-if="slide.type === 'video'"
        :ref="el => { videoEls[i] = el as HTMLVideoElement | null }"
        :autoplay="i === current"
        muted
        loop
        playsinline
        preload="none"
        :poster="slide.poster"
        class="slide-media"
      >
        <source :src="slide.webmSrc" type="video/webm" />
        <source :src="slide.src" type="video/mp4" />
      </video>
      <img
        v-else
        :src="slide.src"
        :alt="slide.alt"
        :fetchpriority="i === 0 ? 'high' : 'low'"
        :loading="i === 0 ? 'eager' : 'lazy'"
        class="slide-media"
      />
    </div>

    <!-- Gradients -->
    <div class="absolute inset-0 bg-gradient-to-b from-black/60 via-black/10 to-transparent pointer-events-none" />
    <div class="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />

    <!-- Copy — bottom left (per-slide, keyed transition) -->
    <Transition name="copy-fade" mode="out-in">
      <div
        :key="current"
        class="absolute bottom-20 md:bottom-16 left-5 md:left-[27px] right-5 md:right-auto max-w-lg"
      >
        <p v-if="currentSlide.label" class="label-xs text-white/60 mb-4 md:mb-5">{{ currentSlide.label }}</p>
        <h1 class="text-white mb-6 md:mb-7" style="font-size:clamp(36px,10.5vw,52px);line-height:1.08;letter-spacing:-0.04em;">
          <span style="font-family:'Instrument Sans',sans-serif;font-weight:400;display:block;">{{ currentSlide.headingMain || 'Quiet luxury,' }}</span>
          <span v-if="currentSlide.headingItalic" style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;display:block;">{{ currentSlide.headingItalic }}</span>
        </h1>
        <NuxtLink v-if="currentSlide.ctaMenu" :to="slideHref(currentSlide)" class="cta-pill-dark">
          {{ currentSlide.ctaText || 'Explore Collection' }}
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" style="flex-shrink:0;">
            <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </NuxtLink>
      </div>
    </Transition>

    <!-- Slide counter — bottom right -->
    <div class="absolute bottom-10 right-8 text-white/40 select-none" style="font-family:'Instrument Sans',sans-serif;font-size:11px;letter-spacing:0.12em;">
      {{ pad(current + 1) }} / {{ pad(slides.length) }}
    </div>

    <!-- Scroll indicator -->
    <div class="scroll-indicator absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center hidden sm:flex">
      <div class="mouse">
        <div class="wheel" />
      </div>
      <div class="chevrons">
        <svg class="chev chev-1" width="10" height="6" viewBox="0 0 10 6" fill="none">
          <path d="M1 1l4 4 4-4" stroke="rgba(255,255,255,0.55)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <svg class="chev chev-2" width="10" height="6" viewBox="0 0 10 6" fill="none">
          <path d="M1 1l4 4 4-4" stroke="rgba(255,255,255,0.3)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
    </div>

    <!-- Custom cursor (client-only to avoid SSR mismatch) -->
    <ClientOnly>
      <Teleport to="body">
        <div
          class="hero-cursor"
          :class="{ 'hero-cursor--visible': cursorVisible }"
          :style="{ left: cursorX + 'px', top: cursorY + 'px' }"
        >
          <svg v-if="cursorSide === 'left'" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 5L9 12l6 7" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <svg v-else width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M9 5l6 7-6 7" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </Teleport>
    </ClientOnly>
  </section>
</template>

<script setup lang="ts">
interface Slide {
  type:           string
  src:            string
  webmSrc?:       string
  poster?:        string
  alt?:           string
  label?:         string
  headingMain?:   string
  headingItalic?: string
  ctaText?:       string
  ctaMenu?:       string
  ctaCategory?:   string
}

const { data: hero } = await useAsyncData<{ slides: Slide[] }>('homepage-hero', () => $fetch('/api/pages/hero'))

const slides = computed<Slide[]>(() => hero.value?.slides?.length ? hero.value.slides : [
  { type: 'video', src: '/Sofa.mp4', webmSrc: '/Sofa.webm', poster: '/Sofa-poster.webp',
    label: 'New Collection — Spring 2026', headingMain: 'Quiet luxury,', headingItalic: 'enduring form.',
    ctaText: 'Explore Collection', ctaMenu: 'furniture', ctaCategory: '' },
  { type: 'image', src: '/hero-slide-2.webp', alt: 'Oretto hero',
    headingMain: 'Worn with', headingItalic: 'intention.', ctaText: 'Shop Clothing', ctaMenu: 'clothing', ctaCategory: '' },
])

function slideHref(slide: Slide) {
  if (!slide.ctaMenu) return '/'
  const base = `/${slide.ctaMenu}-collections`
  return slide.ctaCategory ? `${base}?category=${slide.ctaCategory}` : base
}

const sectionEl   = ref<HTMLElement | null>(null)
const current     = ref(0)
const cursorX     = ref(0)
const cursorY     = ref(0)
const cursorSide  = ref<'left' | 'right'>('right')
const cursorVisible = ref(false)

const currentSlide = computed(() => slides.value[current.value] ?? slides.value[0])

function pad(n: number) { return String(n).padStart(2, '0') }

const videoEls: (HTMLVideoElement | null)[] = []
watch(current, (active) => {
  videoEls.forEach((v, i) => {
    if (!v) return
    if (i === active) v.play().catch(() => {})
    else v.pause()
  })
})

function next() { current.value = (current.value + 1) % slides.value.length }
function prev() { current.value = (current.value - 1 + slides.value.length) % slides.value.length }

function onMouseMove(e: MouseEvent) {
  cursorX.value = e.clientX
  cursorY.value = e.clientY
  const el = sectionEl.value
  if (el) {
    const rect = el.getBoundingClientRect()
    cursorSide.value = e.clientX - rect.left < rect.width / 2 ? 'left' : 'right'
  }
  cursorVisible.value = true
}

function onMouseLeave() {
  cursorVisible.value = false
}

// Touch: swipe left/right to change slide
let touchX = 0
let touchY = 0
let swiped = false
function onTouchStart(e: TouchEvent) {
  touchX = e.touches[0].clientX
  touchY = e.touches[0].clientY
  swiped = false
}
function onTouchEnd(e: TouchEvent) {
  const t  = e.changedTouches[0]
  const dx = t.clientX - touchX
  const dy = t.clientY - touchY
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    dx < 0 ? next() : prev()
    swiped = true
  }
}

function onClick(e: MouseEvent) {
  if (swiped) { swiped = false; return }
  // Don't flip the slide when the tap/click was on the CTA link
  if ((e.target as HTMLElement | null)?.closest('a')) return
  const el = sectionEl.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  e.clientX - rect.left < rect.width / 2 ? prev() : next()
}
</script>

<style scoped>
.hero-slider {
  position: relative;
  width: 100%;
  height:100vh;height:100svh;
  height: 100svh;
  overflow: hidden;
  cursor: none;
}

/* Slides */
.slide {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.9s cubic-bezier(0.4, 0, 0.2, 1);
  pointer-events: none;
}
.slide--active {
  opacity: 1;
  pointer-events: auto;
}
.slide-media {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
}

/* Scroll indicator */
.mouse {
  width: 22px;
  height: 34px;
  border: 1.5px solid rgba(255,255,255,0.35);
  border-radius: 11px;
  display: flex;
  justify-content: center;
  padding-top: 6px;
  box-sizing: border-box;
}
.wheel {
  width: 3px;
  height: 6px;
  background: rgba(255,255,255,0.75);
  border-radius: 2px;
  animation: wheelDrop 2s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
}
@keyframes wheelDrop {
  0%   { transform: translateY(0);    opacity: 1; }
  60%  { transform: translateY(10px); opacity: 0; }
  61%  { transform: translateY(0);    opacity: 0; }
  100% { transform: translateY(0);    opacity: 1; }
}
.chevrons {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 6px;
}
.chev { display: block; animation: chevFade 2s ease-in-out infinite; }
.chev-1 { animation-delay: 0s; }
.chev-2 { animation-delay: 0.2s; }
@keyframes chevFade {
  0%, 100% { opacity: 0.2; transform: translateY(0); }
  50%       { opacity: 1;   transform: translateY(3px); }
}
.copy-fade-enter-active,
.copy-fade-leave-active { transition: opacity 0.6s ease, transform 0.6s ease; }
.copy-fade-enter-from   { opacity: 0; transform: translateY(10px); }
.copy-fade-leave-to     { opacity: 0; transform: translateY(-6px); }
</style>

<!-- Global: cursor lives outside scoped component -->
<style>
.hero-cursor {
  position: fixed;
  width: 72px;
  height: 72px;
  border: 1.5px solid rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  z-index: 9999;
  transform: translate(-50%, -50%);
  opacity: 0;
  transition: opacity 0.2s ease, transform 0.15s ease;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  box-shadow: 0 0 0 1px rgba(255,255,255,0.12) inset;
}
@media (hover: none) {
  .hero-cursor { display: none; }
}
.hero-cursor--visible {
  opacity: 1;
}
</style>
