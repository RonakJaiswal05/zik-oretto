<template>
  <section ref="sectionEl" class="w-full relative overflow-hidden" style="min-height:100svh;">

    <!-- Parallax video — oversized so drift never reveals edges -->
    <div
      class="absolute inset-x-0 will-change-transform"
      style="top:-20%;height:140%;"
      :style="{ transform: `translateY(${offset}px)` }"
    >
      <!-- Starts downloading only when scrolled near, and pauses when out of view -->
      <video ref="videoEl" muted loop playsinline preload="none" class="w-full h-full object-cover">
        <source :src="`/${video.replace(/\.mp4$/i, '.webm')}`" type="video/webm" />
        <source :src="`/${video}`" type="video/mp4" />
      </video>
    </div>

    <!-- Gradient overlay -->
    <div class="absolute inset-0" style="background:linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.3) 45%, rgba(0,0,0,0.04) 100%);" />

    <!-- Content — centred -->
    <div class="absolute inset-0 flex flex-col items-center justify-center text-center px-5">
      <p style="font-family:'Instrument Sans',sans-serif;font-size:9px;text-transform:uppercase;letter-spacing:0.2em;color:rgba(255,255,255,0.5);margin-bottom:18px;">
        The Oretto Experience
      </p>
      <h2 class="text-white" style="font-size:clamp(32px,5vw,68px);line-height:1.06;letter-spacing:-0.04em;margin-bottom:6px;">
        <span style="font-family:'Instrument Sans',sans-serif;font-weight:400;display:block;">Where Space</span>
        <span style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;display:block;">Becomes Still</span>
      </h2>
      <p style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:rgba(255,255,255,0.6);line-height:1.75;letter-spacing:-0.01em;max-width:380px;margin:20px 0 32px;">
        Furniture that quiets the room. Balanced forms, restrained design, and considered materials come together to create spaces that feel effortless, grounded, and deeply at ease.
      </p>
      <NuxtLink to="/furniture" class="cta-pill border border-white/40 text-white hover:bg-white hover:text-oretto-dark transition-all duration-200">
        Discover More
        <svg width="11" height="11" viewBox="0 0 12 12" fill="none" style="flex-shrink:0;">
          <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </NuxtLink>
    </div>

  </section>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{ video?: string }>(), { video: 'video1.mp4' })
const { video } = toRefs(props)
const sectionEl = ref<HTMLElement | null>(null)
const offset    = ref(0)
let rafId: number

function onScroll() {
  if (window.innerWidth < 768) return
  rafId = requestAnimationFrame(() => {
    if (!sectionEl.value) return
    const rect  = sectionEl.value.getBoundingClientRect()
    const viewH = window.innerHeight
    if (rect.bottom < 0 || rect.top > viewH) return
    const sectionCentre = rect.top + rect.height / 2
    const viewCentre    = viewH / 2
    // slower multiplier (0.15 vs 0.35) — less drift, no edge bleed
    offset.value = (sectionCentre - viewCentre) * 0.15
  })
}

const videoEl = ref<HTMLVideoElement | null>(null)
let observer: IntersectionObserver | null = null

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  const v = videoEl.value
  if (!v) return
  if (!('IntersectionObserver' in window)) { v.play().catch(() => {}); return }
  observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) v.play().catch(() => {})
    else v.pause()
  }, { rootMargin: '300px 0px' })
  observer.observe(v)
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(rafId)
  observer?.disconnect()
})
</script>
