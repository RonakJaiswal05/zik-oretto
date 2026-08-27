<template>
  <section ref="sectionEl" class="w-full bg-white px-5 md:px-[60px] py-20 md:py-28 flex flex-col md:flex-row items-start gap-12 md:gap-20">

    <!-- Left — sticky editorial paragraph -->
    <div
      class="flex-none md:w-[65%] md:sticky md:top-28 pt-2"
      style="opacity:0;transform:translateY(20px);transition:opacity 0.9s ease 0.05s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.05s;"
      :style="visible ? { opacity:'1', transform:'translateY(0)' } : {}"
    >
      <p
        style="font-family:'Instrument Sans',sans-serif;font-weight:400;font-size:clamp(22px,2.6vw,38px);color:#111;line-height:1.25;letter-spacing:-0.03em;"
      >
        At Oretto, nothing begins with fabric. It begins with clarity.
        Every line, every form is already resolved. Before the first cut is ever made.
      </p>
    </div>

    <!-- Right — 1 column, 4 rows -->
    <div class="flex-none grid grid-cols-1 gap-6 md:gap-8 content-start md:w-[25%]">
      <div
        v-for="(item, i) in cards"
        :key="item.id"
        :class="i === cards.length - 1 ? 'last-editorial-card' : ''"
        :style="i === cards.length - 1
          ? 'opacity:0;transform:translateY(32px);transition:opacity 0.85s ease,transform 0.85s cubic-bezier(0.16,1,0.3,1);position:relative;z-index:30;margin-bottom:-180px;'
          : 'opacity:0;transform:translateY(32px);transition:opacity 0.85s ease,transform 0.85s cubic-bezier(0.16,1,0.3,1);'"
        :ref="el => cardEls[i] = el as HTMLElement"
      >
        <!-- Portrait image -->
        <div class="relative w-full overflow-hidden mb-4" style="aspect-ratio:3/4;">
          <NuxtImg
            :src="item.image"
            :alt="item.heading"
            loading="lazy"
            class="w-full h-full object-cover object-top"
          />
        </div>
        <!-- Heading -->
        <h3 class="text-oretto-ink mb-1.5" style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;font-size:24px;line-height:1.2;letter-spacing:-0.03em;">{{ item.heading }}</h3>
        <!-- Body -->
        <p
          v-for="(para, j) in item.body"
          :key="j"
          class="text-oretto-ink last:mb-0"
          style="font-family:'Instrument Sans',sans-serif;font-size:18px;line-height:1.25;letter-spacing:-0.02em;"
        >{{ para }}</p>
      </div>
    </div>

  </section>
</template>

<script setup lang="ts">
const sectionEl = ref<HTMLElement | null>(null)
const cardEls   = ref<HTMLElement[]>([])
const visible   = ref(false)

const cards = [
  {
    id: 1,
    image: '/option 1.webp',
    heading: 'Observation',
    body: [
      'We observe posture, movement, presence. How a person enters a room.',
    ],
  },
  {
    id: 2,
    image: '/option 2.webp',
    heading: 'Concept & Form',
    body: [
      'We remove what is unnecessary until only the essential remains. Silhouette, proportion, balance.',
    ],
  },
  {
    id: 3,
    image: '/option 3.webp',
    heading: 'Craftsmanship',
    body: [
      'Every stitch, every cut, every material is chosen with intent. Not to impress, but to endure.',
    ],
  },
  {
    id: 4,
    image: 'https://f005.backblazeb2.com/file/oretto-media/uploads/2026/08/db66bc9288d3-clothing-fit-identity.webp',
    heading: 'Fit & Identity',
    body: [
      'Clothing should not change you. It should reveal you.',
    ],
  },
]

onMounted(() => {
  // Reveal left text when section enters view
  const sectionObs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; sectionObs.disconnect() } },
    { threshold: 0.05 }
  )
  if (sectionEl.value) sectionObs.observe(sectionEl.value)

  // Each card animates in individually as it scrolls into view
  const cardObs = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement
          el.style.opacity = '1'
          el.style.transform = 'translateY(0)'
          // After entrance finishes, hand off to CSS float on last card
          if (el.classList.contains('last-editorial-card')) {
            setTimeout(() => {
              el.style.transform = ''
              el.classList.add('float-anim')
            }, 950)
          }
          cardObs.unobserve(el)
        }
      })
    },
    { threshold: 0.15 }
  )
  cardEls.value.forEach(el => { if (el) cardObs.observe(el) })
})
</script>

<style scoped>
.float-anim {
  animation: floatCard 5s ease-in-out infinite;
}
@keyframes floatCard {
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-14px); }
}
</style>
