<template>
  <section ref="sectionEl" class="w-full h-[100svh] relative overflow-hidden">

    <!-- Parallax image -->
    <div
      class="absolute inset-x-0 will-change-transform"
      :style="{ top:'-15%', bottom:'-15%', height:'130%', transform:`translateY(${offset}px)` }"
    >
      <NuxtImg src="/Image5.webp" alt="Oretto furniture" loading="lazy" class="w-full h-full object-cover" />
    </div>

    <!-- Dark overlay -->
    <div class="absolute inset-0" style="background:linear-gradient(135deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0.18) 100%);" />

    <!-- Content — two columns on desktop, stacked on mobile -->
    <div class="absolute inset-0 flex flex-col md:flex-row items-end md:items-center px-5 md:px-[27px] pb-14 md:pb-0 gap-10 md:gap-0">

      <!-- Left — main statement -->
      <div class="flex-1">
        <h2
          v-rise
          class="text-white"
          style="font-size:clamp(28px,8.2vw,52px);line-height:1.08;letter-spacing:-0.04em;"
        >
          <span style="font-family:'Instrument Sans',sans-serif;font-weight:400;display:block;">Not furniture.</span>
          <span style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;display:block;">A way of thinking.</span>
        </h2>
      </div>

      <!-- Right — supporting copy -->
      <div
        class="md:w-[320px] lg:w-[360px]"
        style="opacity:0;transform:translateY(16px);transition:opacity 0.9s ease 0.35s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.35s;"
        :style="inView ? { opacity:'1', transform:'translateY(0)' } : {}"
      >
        <p
          class="text-white/75 mb-4"
          style="font-size:14px;line-height:1.75;letter-spacing:-0.01em;font-family:'Instrument Sans',sans-serif;"
        >
          We design for the space before the object. Light, proportion, stillness, awareness. The awareness that space precedes anything in it.
        </p>
        <a href="#" class="cta-pill border border-white/40 text-white hover:bg-white hover:text-oretto-dark transition-all duration-200">
          Explore Philosophy
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" style="flex-shrink:0;">
            <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
      </div>

    </div>

  </section>
</template>

<script setup lang="ts">
const sectionEl = ref<HTMLElement | null>(null)
const offset    = ref(0)
const inView    = ref(false)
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
    const lim = rect.height * 0.14
    offset.value = Math.max(-lim, Math.min(lim, (sectionCentre - viewCentre) * 0.35))
  })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  const observer = new IntersectionObserver(
    ([entry]) => { if (entry.isIntersecting) { inView.value = true; observer.disconnect() } },
    { threshold: 0.15 }
  )
  if (sectionEl.value) observer.observe(sectionEl.value)
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(rafId)
})
</script>
