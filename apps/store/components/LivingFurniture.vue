<template>
  <section v-if="pieces.length" ref="sectionEl" class="w-full bg-white px-5 md:px-[27px] py-16 md:py-28">

    <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
      <h2
        v-rise
        class="text-oretto-ink"
        style="font-size:clamp(28px,8.2vw,52px);line-height:1.08;letter-spacing:-0.04em;font-weight:400;"
      >
        <span style="font-family:'Instrument Sans',sans-serif;display:block;">Furniture, refined</span>
        <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;display:block;">to its essence.</em>
      </h2>
      <div class="flex flex-wrap items-center gap-2">
        <button type="button" class="cta-pill border border-oretto-ink/20 text-oretto-ink hover:bg-oretto-dark hover:text-white hover:border-oretto-dark transition-all duration-200" aria-label="Enquire about furniture" @click="open('Furniture')">
          Enquire
        </button>
        <NuxtLink to="/furniture-collections" class="cta-pill-dark">
          View All Pieces
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true" style="flex-shrink:0;">
            <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </NuxtLink>
      </div>
    </div>

    <ul class="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6">
      <li
        v-for="(piece, i) in pieces"
        :key="piece.slug"
        style="opacity:0;transform:translateY(22px);"
        :style="visible
          ? { opacity:'1', transform:'translateY(0)', transition:`opacity 0.85s ease ${0.08 + i * 0.1}s, transform 0.85s cubic-bezier(0.16,1,0.3,1) ${0.08 + i * 0.1}s` }
          : { transition:'none' }"
      >
        <NuxtLink :to="`/furniture-detail/${piece.slug}`" class="group block">
          <div class="relative overflow-hidden mb-4 bg-oretto-cream" style="aspect-ratio:4/5;">
            <img
              :src="piece.image"
              alt=""
              loading="lazy"
              decoding="async"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          </div>
          <p class="label-xs text-oretto-ink/40 mb-1.5" style="min-height:1em;">{{ piece.collection }}</p>
          <h3 style="font-family:'Instrument Sans',sans-serif;font-size:14px;color:#111111;letter-spacing:-0.02em;line-height:1.4;font-weight:400;">
            {{ piece.name }}
          </h3>
        </NuxtLink>
      </li>
    </ul>

  </section>
</template>

<script setup lang="ts">
interface FurnitureRow {
  slug: string
  name: string
  collectionLabel: string | null
  categoryName: string | null
  listingImage: string | null
  mainImage: string | null
}

const { open } = useConsultationModal()

// The four most recently updated published pieces
const { data } = await useAsyncData('living-furniture', () => $fetch<FurnitureRow[]>('/api/furniture'), {
  transform: rows => rows
    .filter(r => r.listingImage || r.mainImage)
    .slice(0, 4)
    .map(r => ({
      slug:       r.slug,
      name:       r.name,
      collection: r.collectionLabel || r.categoryName || '',
      image:      (r.listingImage || r.mainImage) as string,
    })),
})
const pieces = computed(() => data.value ?? [])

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
