<template>
  <section class="w-full h-[100svh] bg-white flex flex-col justify-center px-4 md:px-[27px]">

    <!-- Section label -->
    <p
      class="label-xs text-oretto-ink/35 mb-6 md:mb-8"
      style="opacity:0;transform:translateY(12px);transition:opacity 0.7s ease,transform 0.7s cubic-bezier(0.16,1,0.3,1);"
      :style="visible ? { opacity:'1', transform:'translateY(0)' } : {}"
      ref="labelEl"
    >Collections</p>

    <!-- Three column grid -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
      <div
        v-for="(cat, i) in categories"
        :key="cat.id"
        class="group cursor-pointer"
        style="opacity:0;transform:translateY(22px);"
        :style="visible
          ? { opacity:'1', transform:'translateY(0)', transition:`opacity 0.85s ease ${0.1 + i*0.12}s, transform 0.85s cubic-bezier(0.16,1,0.3,1) ${0.1 + i*0.12}s` }
          : { transition:'none' }"
      >
        <!-- Image -->
        <div class="relative overflow-hidden mb-4" style="aspect-ratio:4/3;">
          <img
            :src="cat.image"
            :alt="cat.label"
            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <!-- Hover overlay -->
          <div class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
          <!-- Category badge -->
          <div class="absolute top-4 left-4">
            <span
              class="label-xs text-oretto-ink/70 bg-white/85 backdrop-blur-sm px-3 py-1.5 rounded-full"
            >{{ cat.label }}</span>
          </div>
        </div>
        <!-- Text -->
        <h3
          v-rise
          class="text-oretto-ink mb-1"
          style="font-family:'Instrument Sans',sans-serif;font-size:15px;font-weight:400;letter-spacing:-0.02em;"
        >{{ cat.heading }}</h3>
        <p style="font-family:'Instrument Sans',sans-serif;font-size:12px;color:#6B6B6B;letter-spacing:-0.01em;">{{ cat.sub }}</p>
      </div>
    </div>

  </section>
</template>

<script setup lang="ts">
const labelEl = ref<HTMLElement | null>(null)
const visible  = ref(false)

const categories = [
  {
    id: 1,
    label: 'Indoor',
    heading: 'Living & Dining',
    sub: 'Crafted for the spaces you return to',
    image: '/Image8.webp',
  },
  {
    id: 2,
    label: 'Outdoor',
    heading: 'Terrace & Garden',
    sub: 'Stillness that extends beyond walls',
    image: '/Image5.webp',
  },
  {
    id: 3,
    label: 'Objects',
    heading: 'Accents & Form',
    sub: 'Details that hold the room together',
    image: '/Image1.webp',
  },
]

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.1 }
  )
  if (labelEl.value) obs.observe(labelEl.value)
})
</script>
