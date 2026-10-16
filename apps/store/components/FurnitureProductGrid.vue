<template>
  <section class="w-full min-h-[100svh] md:h-[100svh] bg-white flex flex-col justify-center px-4 md:px-[27px] py-16 md:py-0 md:overflow-y-auto">

    <!-- Header -->
    <div class="flex items-end justify-between mb-6 md:mb-8">
      <div>
        <p class="label-xs text-oretto-ink/35 mb-2">The Edit</p>
        <h2 v-rise style="font-size:clamp(28px,8.2vw,52px);line-height:1.08;letter-spacing:-0.04em;font-weight:400;">
          <span style="font-family:'Instrument Sans',sans-serif;display:block;">Selected</span>
          <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;display:block;">Pieces.</em>
        </h2>
      </div>
      <a
        href="#"
        class="hidden sm:flex items-center gap-2 label-xs text-oretto-ink/40 hover:text-oretto-ink transition-colors duration-200"
      >
        View All
        <svg class="w-3.5 h-3.5" viewBox="0 0 12 12" fill="none">
          <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </a>
    </div>

    <!-- Divider -->
    <div class="border-t border-oretto-ink/8 mb-8 md:mb-10" />

    <!-- Grid — 2 cols mobile, 4 cols desktop -->
    <div ref="gridWrap" class="grid grid-cols-2 md:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-10">
      <div
        v-for="(item, i) in products"
        :key="item.id"
        class="group cursor-pointer"
        style="opacity:0;transform:translateY(20px);"
        :style="gridVisible
          ? { opacity:'1', transform:'translateY(0)', transition:`opacity 0.8s ease ${0.05 * i}s, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${0.05 * i}s` }
          : { transition:'none' }"
      >
        <!-- Image -->
        <div class="relative overflow-hidden mb-3" style="aspect-ratio:3/4;">
          <img
            :src="item.image"
            :alt="item.name"
            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        </div>
        <!-- Info -->
        <p class="label-xs text-oretto-muted mb-1">{{ item.category }}</p>
        <h3
          class="text-oretto-ink"
          style="font-family:'Instrument Sans',sans-serif;font-size:13px;line-height:1.35;letter-spacing:-0.01em;"
        >{{ item.name }}</h3>
      </div>
    </div>

    <!-- Mobile view all -->
    <div class="flex justify-center mt-10 sm:hidden">
      <a href="#" class="cta-pill border border-oretto-ink/20 text-oretto-ink hover:bg-oretto-dark hover:text-white hover:border-oretto-dark transition-all duration-200">
        View All Pieces
        <svg width="11" height="11" viewBox="0 0 12 12" fill="none" style="flex-shrink:0;">
          <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </a>
    </div>

  </section>
</template>

<script setup lang="ts">
const gridWrap    = ref<HTMLElement | null>(null)
const gridVisible = ref(false)

const products = [
  { id: 1, category: 'Seating',   name: 'Low Lounge Chair — Chalk',    image: '/Image1.webp' },
  { id: 2, category: 'Tables',    name: 'Round Dining Table — Walnut', image: '/Image8.webp' },
  { id: 3, category: 'Storage',   name: 'Open Shelf Unit — Ash',       image: '/Image5.webp' },
  { id: 4, category: 'Objects',   name: 'Drum Side Table — Sage',      image: '/Image1.webp' },
  { id: 5, category: 'Seating',   name: 'Swivel Armchair — Sand',      image: '/Image8.webp' },
  { id: 6, category: 'Lighting',  name: 'Arc Floor Lamp — Brass',      image: '/Image5.webp' },
  { id: 7, category: 'Tables',    name: 'Console Table — Bone',        image: '/Image1.webp' },
  { id: 8, category: 'Textiles',  name: 'Wool Throw — Stone',          image: '/Image8.webp' },
]

onMounted(() => {
  if (!gridWrap.value) return
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { gridVisible.value = true; obs.disconnect() } },
    { threshold: 0.05 }
  )
  obs.observe(gridWrap.value)
})
</script>
