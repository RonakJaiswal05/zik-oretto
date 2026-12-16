<template>
  <section id="living-categories" ref="sectionEl" class="w-full bg-white px-5 md:px-[27px] pt-6 pb-16 md:pb-28">

    <div class="border-t border-oretto-ink/8 mb-10 md:mb-14" />

    <h2
      v-rise
      class="text-oretto-ink mb-10 md:mb-14"
      style="font-size:clamp(28px,8.2vw,52px);line-height:1.08;letter-spacing:-0.04em;font-weight:400;text-wrap:balance;"
    >
      <span style="font-family:'Instrument Sans',sans-serif;display:block;">Begin with a room,</span>
      <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;display:block;">or with a piece.</em>
    </h2>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-6">
      <article
        v-for="(cat, i) in categories"
        :key="cat.to"
        style="opacity:0;transform:translateY(22px);"
        :style="visible
          ? { opacity:'1', transform:'translateY(0)', transition:`opacity 0.85s ease ${0.1 + i * 0.12}s, transform 0.85s cubic-bezier(0.16,1,0.3,1) ${0.1 + i * 0.12}s` }
          : { transition:'none' }"
      >
        <NuxtLink :to="cat.to" class="group block relative overflow-hidden mb-5" style="aspect-ratio:4/3;" :aria-label="`Explore ${cat.title}`">
          <img
            :src="cat.image"
            :srcset="cat.srcset"
            sizes="(min-width: 768px) 50vw, 100vw"
            :alt="cat.alt"
            loading="lazy"
            decoding="async"
            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
          <span class="absolute top-4 left-4 label-xs text-oretto-ink/75 bg-white/90 px-3 py-1.5 rounded-full">{{ cat.title }}</span>
        </NuxtLink>

        <div class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
          <div>
            <h3 class="text-oretto-ink mb-1.5" style="font-family:'Instrument Sans',sans-serif;font-size:20px;font-weight:400;letter-spacing:-0.03em;line-height:1.2;">
              {{ cat.title }}
            </h3>
            <p class="sm:min-h-[3.2em]" style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:#6B6B6B;letter-spacing:-0.01em;line-height:1.6;max-width:360px;">{{ cat.sub }}</p>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button type="button" class="cta-pill border border-oretto-ink/20 text-oretto-ink hover:bg-oretto-dark hover:text-white hover:border-oretto-dark transition-all duration-200" :aria-label="`Enquire about ${cat.title}`" @click="open(cat.context)">
              Enquire
            </button>
            <NuxtLink :to="cat.to" class="cta-pill-dark">
              Explore
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true" style="flex-shrink:0;">
                <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </NuxtLink>
          </div>
        </div>
      </article>
    </div>

  </section>
</template>

<script setup lang="ts">
const { open } = useConsultationModal()

// Oretto Living's categories. Add an entry here when a new one launches.
const categories = [
  {
    title:   'Interior Design',
    sub:     'Design and execution, from the first drawing to the finished space.',
    to:      '/interior-design',
    context: 'Interior Design',
    image:   '/living/stone-timber-residence-2-1600.webp',
    srcset:  '/living/stone-timber-residence-2-800.webp 800w, /living/stone-timber-residence-2-1600.webp 1600w',
    alt:     'Living room with curved sofas, a timber ceiling and a bronze sculpture',
  },
  {
    title:   'Furniture',
    sub:     'Pieces refined to their essence, made to settle into a room.',
    to:      '/furniture',
    context: 'Furniture',
    image:   'https://oretto.com/media/uploads/2026/08/d000f64a8569-featured-project-1.webp',
    srcset:  undefined,
    alt:     'Oretto furniture in a calm, sunlit living room',
  },
]

const sectionEl = ref<HTMLElement | null>(null)
const visible   = ref(false)

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.12 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
})
</script>
