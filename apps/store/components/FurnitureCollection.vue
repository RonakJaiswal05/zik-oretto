<template>
  <section id="furniture-collection" ref="sectionEl" class="w-full min-h-[100svh] md:h-screen bg-white px-5 md:px-[27px] pt-20 md:pt-24 pb-12 flex flex-col gap-8 md:overflow-hidden">

    <!-- Header row -->
    <div
      class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
      style="opacity:0;transform:translateY(16px);transition:opacity 0.9s ease,transform 0.9s cubic-bezier(0.16,1,0.3,1);"
      :style="visible ? { opacity:'1', transform:'translateY(0)' } : {}"
    >
      <div>
        <p class="label-xs text-oretto-ink/35 mb-3" style="font-family:'Instrument Sans',sans-serif;">The Collection — Spring 2026</p>
        <h2 style="font-size:clamp(28px,8.2vw,52px);line-height:1.08;letter-spacing:-0.04em;color:#111;">
          <span style="font-family:'Instrument Sans',sans-serif;font-weight:400;display:block;">Pieces that</span>
          <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;display:block;">hold the room.</em>
        </h2>
      </div>
      <NuxtLink
        to="/furniture-detail"
        class="self-start sm:self-auto cta-pill border border-oretto-ink/20 text-oretto-ink hover:bg-oretto-dark hover:text-white hover:border-oretto-dark transition-all duration-200"
      >
        View All Pieces
        <svg width="11" height="11" viewBox="0 0 12 12" fill="none" style="flex-shrink:0;">
          <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </NuxtLink>
    </div>

    <!-- Category cards -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
      <NuxtLink
        v-for="(cat, i) in categories"
        :key="cat.id"
        to="/furniture-detail"
        class="group cursor-pointer"
        style="opacity:0;transform:translateY(22px);"
        :style="visible
          ? { opacity:'1', transform:'translateY(0)', transition:`opacity 0.85s ease ${0.1 + i * 0.12}s, transform 0.85s cubic-bezier(0.16,1,0.3,1) ${0.1 + i * 0.12}s` }
          : { transition:'none' }"
      >
        <!-- Image -->
        <div class="relative overflow-hidden mb-4" :style="{ aspectRatio: cat.aspect }">
          <img
            :src="cat.image"
            :alt="cat.label"
            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
          <!-- Badge -->
          <div class="absolute top-4 left-4">
            <span class="label-xs text-oretto-ink/70 bg-white/85 backdrop-blur-sm px-3 py-1.5 rounded-full">
              {{ cat.label }}
            </span>
          </div>
        </div>
        <!-- Text -->
        <h3
          v-rise
          class="text-oretto-ink mb-1"
          style="font-family:'Instrument Sans',sans-serif;font-size:15px;font-weight:400;letter-spacing:-0.02em;"
        >{{ cat.heading }}</h3>
        <p style="font-family:'Instrument Sans',sans-serif;font-size:12px;color:#6B6B6B;letter-spacing:-0.01em;">{{ cat.sub }}</p>
      </NuxtLink>
    </div>

  </section>
</template>

<script setup lang="ts">
const sectionEl = ref<HTMLElement | null>(null)
const visible   = ref(false)

const categories = [
  {
    id: 1,
    label: 'Indoor',
    heading: 'Living & Dining',
    sub: 'Crafted for the spaces you return to',
    image: '/Image8.webp',
    aspect: '1/1',
  },
  {
    id: 2,
    label: 'Outdoor',
    heading: 'Terrace & Garden',
    sub: 'Stillness that extends beyond walls',
    image: '/Image5.webp',
    aspect: '3/2',
  },
  {
    id: 3,
    label: 'Others',
    heading: 'Accents & Form',
    sub: 'Details that hold the room together',
    image: '/Image1.webp',
    aspect: '4/3',
  },
]

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.08 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
})
</script>
