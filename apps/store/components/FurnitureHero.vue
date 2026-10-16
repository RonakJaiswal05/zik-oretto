<template>
  <section ref="sectionEl" class="relative w-full h-[100svh] overflow-hidden">

    <!-- Parallax video -->
    <div
      class="absolute inset-x-0 will-change-transform"
      :style="{ top: '-15%', bottom: '-15%', height: '130%', transform: `translateY(${offset}px)` }"
    >
      <video autoplay muted loop playsinline poster="/table-poster.webp" class="w-full h-full object-cover object-center">
        <source v-if="heroVideo" :src="heroVideo" type="video/mp4" />
        <template v-else>
          <source src="/table.webm" type="video/webm" />
          <source src="/table.mp4" type="video/mp4" />
        </template>
      </video>
    </div>

    <!-- Gradients -->
    <div class="absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-transparent pointer-events-none" />
    <div class="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />

    <!-- Copy — bottom left -->
    <div class="absolute bottom-20 md:bottom-16 left-5 md:left-[27px] right-5 md:right-auto max-w-lg">
      <p class="label-xs text-white/60 mb-4 md:mb-5">Furniture — Spring 2026</p>
      <h1 v-rise class="text-white mb-6 md:mb-7" style="font-size:clamp(36px,10.5vw,52px);line-height:1.08;letter-spacing:-0.04em;">
        <span style="font-family:'Instrument Sans',sans-serif;font-weight:400;display:block;">Not furniture.</span>
        <span style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;display:block;">A way of thinking.</span>
      </h1>
      <NuxtLink to="/furniture-collections" class="cta-pill border border-white/40 text-white hover:bg-white hover:text-oretto-dark transition-all duration-200">
        Explore Collection
        <svg width="11" height="11" viewBox="0 0 12 12" fill="none" style="flex-shrink:0;">
          <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </NuxtLink>
    </div>

    <!-- Scroll indicator -->
    <div class="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center">
      <div class="mouse">
        <div class="wheel" />
      </div>
      <div class="chevrons mt-1.5">
        <svg class="chev chev-1" width="10" height="6" viewBox="0 0 10 6" fill="none">
          <path d="M1 1l4 4 4-4" stroke="rgba(255,255,255,0.55)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <svg class="chev chev-2" width="10" height="6" viewBox="0 0 10 6" fill="none">
          <path d="M1 1l4 4 4-4" stroke="rgba(255,255,255,0.3)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
    </div>

  </section>
</template>

<script setup lang="ts">
const sectionEl = ref<HTMLElement | null>(null)
const offset    = ref(0)
let rafId: number

const { data: panels } = await useAsyncData('collection-panels', () => $fetch('/api/pages/collection-panels'))
const heroVideo = computed(() => (panels.value as any)?.furniture?.heroVideo || null)

function onScroll() {
  if (window.innerWidth < 768) return
  rafId = requestAnimationFrame(() => {
    offset.value = window.scrollY * 0.4
  })
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(rafId)
})
</script>

<style scoped>
.mouse {
  width: 22px; height: 34px;
  border: 1.5px solid rgba(255,255,255,0.35);
  border-radius: 11px;
  display: flex; justify-content: center;
  padding-top: 6px; box-sizing: border-box;
}
.wheel {
  width: 3px; height: 6px;
  background: rgba(255,255,255,0.75);
  border-radius: 2px;
  animation: wheelDrop 2s cubic-bezier(0.45,0.05,0.55,0.95) infinite;
}
@keyframes wheelDrop {
  0%   { transform: translateY(0);    opacity: 1; }
  60%  { transform: translateY(10px); opacity: 0; }
  61%  { transform: translateY(0);    opacity: 0; }
  100% { transform: translateY(0);    opacity: 1; }
}
.chevrons { display: flex; flex-direction: column; align-items: center; }
.chev { display: block; animation: chevFade 2s ease-in-out infinite; }
.chev-1 { animation-delay: 0s; }
.chev-2 { animation-delay: 0.2s; }
@keyframes chevFade {
  0%, 100% { opacity: 0.2; transform: translateY(0); }
  50%       { opacity: 1;   transform: translateY(3px); }
}
</style>
