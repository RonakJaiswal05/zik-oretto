<template>
  <section ref="sectionEl" class="w-full flex flex-col md:flex-row md:h-screen">

    <!-- ── Left — Men ── -->
    <div
      class="relative overflow-hidden flex-1 group cursor-pointer min-h-[58svh] md:min-h-0"
      @mouseenter="hover = 'men'"
      @mouseleave="hover = null"
    >
      <NuxtImg
        src="/Mens.webp"
        alt="Men"
        loading="lazy"
        class="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out"
        :style="hover === 'men' ? 'transform:scale(1.05)' : 'transform:scale(1)'"
      />
      <!-- Gradient -->
      <div class="absolute inset-0 transition-opacity duration-500"
           style="background:radial-gradient(ellipse at center, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.55) 100%);"
           :style="hover === 'men' ? 'opacity:0.85' : 'opacity:1'" />

      <!-- Thin right divider -->
      <div class="absolute inset-y-0 right-0 w-px" style="background:rgba(255,255,255,0.15);z-index:2;" />

      <!-- Content -->
      <div
        class="absolute inset-0 flex flex-col items-center justify-center text-center px-8 md:px-12"
        style="opacity:0;transform:translateY(16px);transition:opacity 0.8s ease 0.05s,transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.05s;"
        :style="visible ? { opacity:'1', transform:'translateY(0)' } : {}"
      >
        <p class="label-xs text-white/50 mb-4">Men</p>
        <h2 style="font-weight:400;letter-spacing:-0.04em;line-height:1.1;color:#fff;margin-bottom:24px;font-size:clamp(28px,3.2vw,48px);">
          <span style="font-family:'Instrument Sans',sans-serif;display:block;">Crafted For</span>
          <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;display:block;">Everyday Grace</em>
        </h2>
        <NuxtLink
          to="/clothing-collections"
          class="panel-link flex items-center gap-2 text-white/70 hover:text-white transition-colors duration-200"
          style="font-family:'Instrument Sans',sans-serif;font-size:10px;letter-spacing:0.14em;text-transform:uppercase;"
        >
          View Lookbook
          <svg width="14" height="1" viewBox="0 0 14 1" fill="none">
            <line x1="0" y1="0.5" x2="14" y2="0.5" stroke="currentColor" stroke-width="0.8"/>
          </svg>
        </NuxtLink>
      </div>
    </div>

    <!-- ── Right — Women ── -->
    <div
      class="relative overflow-hidden flex-1 group cursor-pointer min-h-[58svh] md:min-h-0"
      @mouseenter="hover = 'women'"
      @mouseleave="hover = null"
    >
      <NuxtImg
        src="https://oretto.com/media/uploads/2026/08/85ca406d7732-clothing-women-panel.webp"
        alt="Women"
        loading="lazy"
        class="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out"
        :style="hover === 'women' ? 'transform:scale(1.05)' : 'transform:scale(1)'"
      />
      <!-- Gradient -->
      <div class="absolute inset-0 transition-opacity duration-500"
           style="background:radial-gradient(ellipse at center, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.55) 100%);"
           :style="hover === 'women' ? 'opacity:0.85' : 'opacity:1'" />

      <!-- Content -->
      <div
        class="absolute inset-0 flex flex-col items-center justify-center text-center px-8 md:px-12"
        style="opacity:0;transform:translateY(16px);transition:opacity 0.8s ease 0.15s,transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.15s;"
        :style="visible ? { opacity:'1', transform:'translateY(0)' } : {}"
      >
        <p class="label-xs text-white/50 mb-4">Women</p>
        <h2 style="font-weight:400;letter-spacing:-0.04em;line-height:1.1;color:#fff;margin-bottom:24px;font-size:clamp(28px,3.2vw,48px);">
          <span style="font-family:'Instrument Sans',sans-serif;display:block;">Sculpted Living,</span>
          <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;display:block;">Quiet Luxury</em>
        </h2>
        <NuxtLink
          to="/clothing-collections"
          class="panel-link flex items-center gap-2 text-white/70 hover:text-white transition-colors duration-200"
          style="font-family:'Instrument Sans',sans-serif;font-size:10px;letter-spacing:0.14em;text-transform:uppercase;"
        >
          View Lookbook
          <svg width="14" height="1" viewBox="0 0 14 1" fill="none">
            <line x1="0" y1="0.5" x2="14" y2="0.5" stroke="currentColor" stroke-width="0.8"/>
          </svg>
        </NuxtLink>
      </div>
    </div>

  </section>
</template>

<script setup lang="ts">
const sectionEl = ref<HTMLElement | null>(null)
const visible   = ref(false)
const hover     = ref<'men' | 'women' | null>(null)

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.1 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
})
</script>

<style scoped>
/* The whole panel is the click target: the link's ::after stretches over the
   positioned content layer, so a tap anywhere on Men or Women opens the collection. */
.panel-link::after {
  content: '';
  position: absolute;
  inset: 0;
}
</style>
