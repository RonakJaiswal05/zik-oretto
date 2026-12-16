<template>
  <div>

    <!-- ── Section 1: Dark fabric feature ── -->
    <section ref="darkEl" class="relative w-full h-[100svh] overflow-hidden">

      <!-- Parallax background -->
      <div
        class="absolute inset-x-0 will-change-transform"
        :style="{ top:'-12%', bottom:'-12%', height:'124%', transform:`translateY(${darkOffset}px)` }"
      >
        <NuxtImg src="/Image11.webp" alt="Oretto fabric" loading="lazy" class="w-full h-full object-cover" />
      </div>

      <!-- Dark gradient overlay -->
      <div class="absolute inset-0" style="background:rgba(0,0,0,0.62);" />

      <!-- Center content -->
      <div
        class="absolute inset-0 flex flex-col items-center justify-center text-center px-5"
        style="opacity:0;transform:translateY(20px);transition:opacity 0.9s ease 0.1s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s;"
        :style="darkVisible ? { opacity:'1', transform:'translateY(0)' } : {}"
      >
        <p class="label-xs text-white/45 mb-6">Experience</p>
        <h2 style="font-weight:400;letter-spacing:-0.04em;line-height:1.1;color:#fff;font-size:clamp(28px,4vw,52px);max-width:600px;margin-bottom:20px;">
          <span style="font-family:'Instrument Sans',sans-serif;display:block;">Experience effortless living,</span>
          <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;display:block;">defined by your lifestyle.</em>
        </h2>
        <p style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:rgba(255,255,255,0.52);letter-spacing:-0.01em;line-height:1.75;max-width:320px;margin-bottom:32px;">
          Clothing that doesn't shout. Pieces that stay — that age alongside you and never leave the room.
        </p>
        <NuxtLink
          to="/clothing-collections"
          class="cta-pill border border-white/35 text-white hover:bg-white hover:text-oretto-dark transition-all duration-200"
        >
          Shop All Collection
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" style="flex-shrink:0;">
            <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </NuxtLink>
      </div>

    </section>


  </div>
</template>

<script setup lang="ts">
const darkEl      = ref<HTMLElement | null>(null)
const lightEl     = ref<HTMLElement | null>(null)
const darkOffset  = ref(0)
const darkVisible = ref(false)
const lightVisible= ref(false)
let rafId: number

function onScroll() {
  if (window.innerWidth < 768) return
  rafId = requestAnimationFrame(() => {
    if (darkEl.value) {
      const rect  = darkEl.value.getBoundingClientRect()
      const viewH = window.innerHeight
      if (rect.bottom > 0 && rect.top < viewH) {
        darkOffset.value = (rect.top + rect.height / 2 - viewH / 2) * 0.1
      }
    }
  })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })

  const obsOpts = { threshold: 0.1 }

  const darkObs = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { darkVisible.value = true; darkObs.disconnect() }
  }, obsOpts)
  if (darkEl.value) darkObs.observe(darkEl.value)

  const lightObs = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { lightVisible.value = true; lightObs.disconnect() }
  }, obsOpts)
  if (lightEl.value) lightObs.observe(lightEl.value)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(rafId)
})
</script>
