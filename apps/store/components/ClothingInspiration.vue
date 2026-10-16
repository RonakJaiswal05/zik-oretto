<template>
  <section ref="sectionEl" class="relative w-full h-[100svh] overflow-hidden">

    <!-- Parallax background -->
    <div
      class="absolute inset-x-0 will-change-transform"
      :style="{ top:'-10%', bottom:'-10%', height:'120%', transform:`translateY(${offset}px)` }"
    >
      <NuxtImg src="/Image9.webp" alt="Oretto tailored thinking" loading="lazy" class="w-full h-full object-cover object-top" />
    </div>

    <!-- Gradient overlays -->
    <div class="absolute inset-0" style="background:linear-gradient(to bottom, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.05) 40%, rgba(0,0,0,0.55) 100%);" />
    <div class="absolute inset-0" style="background:linear-gradient(to right, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.12) 55%, transparent 100%);" />

    <!-- Left content -->
    <div class="absolute inset-0 flex items-end md:items-center px-5 md:px-[27px] pb-16 md:pb-0">
      <div style="max-width:420px;">

        <p
          class="label-xs text-white/50 mb-5"
          style="opacity:0;transform:translateY(10px);transition:opacity 0.7s ease 0.1s,transform 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s;"
          :style="inView ? { opacity:'1', transform:'translateY(0)' } : {}"
        >WHY US</p>

        <h2 v-rise class="text-white mb-5" style="font-size:clamp(28px,3.5vw,46px);line-height:1.1;letter-spacing:-0.04em;font-weight:400;">
          <span style="font-family:'Instrument Sans',sans-serif;display:block;">Tailored</span>
          <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;display:block;">Thinking.</em>
        </h2>

        <p
          style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:rgba(255,255,255,0.60);letter-spacing:-0.01em;line-height:1.8;margin-bottom:28px;opacity:0;transform:translateY(10px);transition:opacity 0.7s ease 0.3s,transform 0.7s cubic-bezier(0.16,1,0.3,1) 0.3s;"
          :style="inView ? { opacity:'1', transform:'translateY(0)' } : {}"
        >
          Nothing is created for everyone.<br/>Every piece has a point of view.
        </p>

        <a
          href="#"
          class="cta-pill border border-white/35 text-white hover:bg-white hover:text-oretto-dark transition-all duration-200"
          style="opacity:0;transform:translateY(10px);transition:opacity 0.7s ease 0.45s,transform 0.7s cubic-bezier(0.16,1,0.3,1) 0.45s;"
          :style="inView ? { opacity:'1', transform:'translateY(0)' } : {}"
        >
          Shop All Collection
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
    offset.value = (rect.top + rect.height / 2 - viewH / 2) * 0.12
  })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { inView.value = true; obs.disconnect() } },
    { threshold: 0.1 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(rafId)
})
</script>
