<template>
  <section class="w-full bg-white py-5 px-4 md:px-[27px] flex flex-col" style="min-height:100svh;">
    <div class="flex flex-col md:flex-row gap-4 flex-1 min-h-0">
      <NuxtLink v-for="card in cards" :key="card.id" to="/furniture-collections"
        class="relative overflow-hidden group cursor-pointer rounded-xl flex-1"
        style="min-height:280px;"
      >
        <img :src="card.image" :alt="card.heading"
          class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div class="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
        <div class="absolute inset-0 flex flex-col justify-end p-6 md:p-9">
          <h3 v-rise class="text-white mb-4 md:mb-5" style="font-size:52px;line-height:1.08;letter-spacing:-0.04em;">
            <span style="font-family:'Instrument Sans',sans-serif;font-weight:400;display:block;">{{ card.heading }}</span>
            <span style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;display:block;">{{ card.subheading }}</span>
          </h3>
          <span class="cta-pill-dark self-start">
            {{ card.cta }}
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" style="flex-shrink:0;">
              <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
        </div>
      </NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
const cards = [
  {
    id: 1,
    heading: 'Experience effortless living',
    subheading: 'Defined by quiet comfort',
    cta: 'Explore Living',
    image: '/Image3.jpg',
  },
  {
    id: 2,
    heading: 'The art of refined spaces',
    subheading: 'Crafted for stillness',
    cta: 'Shop Furniture',
    image: '/Image4.jpg',
  },
]
</script>
