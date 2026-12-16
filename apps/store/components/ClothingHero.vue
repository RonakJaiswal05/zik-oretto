<template>
  <section class="relative w-full h-[100svh] overflow-hidden">

    <!-- Full-width parallax video -->
    <div
      class="absolute inset-x-0 will-change-transform"
      :style="{ top: '-15%', bottom: '-15%', height: '130%', transform: `translateY(${offset * 0.4}px)` }"
    >
      <video autoplay muted loop playsinline poster="/video3-poster.webp" class="w-full h-full object-cover object-center">
        <source v-if="heroVideo" :src="heroVideo" type="video/mp4" />
        <template v-else>
          <source src="/video3.webm" type="video/webm" />
          <source src="/video3.mp4" type="video/mp4" />
        </template>
      </video>
    </div>

    <!-- Gradients -->
    <div class="absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-transparent pointer-events-none" />
    <div class="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />

    <!-- Navbar blur band at top -->
    <div class="absolute inset-x-0 top-0 h-24 z-10"
         style="background:linear-gradient(to bottom,rgba(0,0,0,0.35) 0%,transparent 100%);" />


    <!-- Copy — bottom left (on top of left image) -->
    <div class="absolute z-10 px-5 md:px-[27px]" style="bottom:72px;">
      <p
        class="label-xs text-white/55 mb-4"
        style="opacity:0;transform:translateY(10px);transition:opacity 0.7s ease 0.1s,transform 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s;"
        :style="ready ? { opacity:'1', transform:'translateY(0)' } : {}"
      >Oretto Clothing</p>
      <h1
        v-rise
        class="text-white"
        style="font-size:clamp(36px,4.5vw,60px);line-height:1.06;letter-spacing:-0.04em;max-width:520px;"
      >
        <span style="font-family:'Instrument Sans',sans-serif;font-weight:400;display:block;">Nothing begins</span>
        <span style="font-family:'Instrument Sans',sans-serif;font-weight:400;display:block;">with fabric.</span>
        <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;display:block;">It begins with clarity.</em>
      </h1>
      <NuxtLink
        to="/clothing-collections"
        class="cta-pill border border-white/35 text-white hover:bg-white hover:text-oretto-dark transition-all duration-200 mt-7 inline-flex"
        style="opacity:0;transform:translateY(10px);transition:opacity 0.7s ease 0.45s,transform 0.7s cubic-bezier(0.16,1,0.3,1) 0.45s;"
        :style="ready ? { opacity:'1', transform:'translateY(0)' } : {}"
      >
        Explore Collection
        <svg width="11" height="11" viewBox="0 0 12 12" fill="none" style="flex-shrink:0;">
          <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </NuxtLink>
    </div>

    <!-- Scroll indicator -->
    <div class="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center z-10">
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
const offset = ref(0)
const ready  = ref(false)
let rafId: number

const { data: panels } = await useAsyncData('collection-panels', () => $fetch('/api/pages/collection-panels'))
const heroVideo = computed(() => (panels.value as any)?.clothing?.heroVideo || null)

function onScroll() {
  if (window.innerWidth < 768) return
  rafId = requestAnimationFrame(() => {
    offset.value = window.scrollY
  })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  requestAnimationFrame(() => { ready.value = true })
})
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
