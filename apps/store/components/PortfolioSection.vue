<template>
  <section id="portfolio" class="w-full bg-white flex flex-col justify-center overflow-hidden py-16 md:py-0 md:h-screen">
    <div class="px-4 md:px-[27px]">

      <!-- Header row -->
      <div class="flex items-center justify-between mb-6 md:mb-8">
        <h2 v-rise style="font-family:'Instrument Sans',sans-serif;font-size:clamp(28px,8.2vw,52px);font-weight:400;letter-spacing:-0.04em;line-height:1.08;color:#111111;">
          {{ heading.headingMain || 'Selected' }} <em style="font-family:'Playfair Display',serif;font-style:italic;">{{ heading.headingItalic || 'Pieces.' }}</em>
        </h2>
        <NuxtLink :to="viewAllHref" class="flex items-center gap-2 text-[10px] uppercase text-oretto-ink/70 hover:text-oretto-ink transition-colors duration-200" style="font-family:'Instrument Sans',sans-serif;letter-spacing:0.14em;">
          View All
          <svg class="w-3.5 h-3.5" viewBox="0 0 12 12" fill="none">
            <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </NuxtLink>
      </div>

      <!-- Filter tabs — scrollable on mobile -->
      <div class="flex items-center gap-2 md:gap-3 mb-6 md:mb-8 overflow-x-auto scrollbar-hide pb-1">
        <button
          v-for="tab in filters"
          :key="tab"
          class="px-4 md:px-5 py-1.5 text-[10px] uppercase rounded-full transition-all duration-300 outline-none flex-none"
          :style="activeFilter === tab
            ? 'font-family:\'Instrument Sans\',sans-serif;letter-spacing:0.14em;color:#111111;border:1px solid #111111;font-weight:500;'
            : 'font-family:\'Instrument Sans\',sans-serif;letter-spacing:0.14em;color:#666666;border:1px solid transparent;font-weight:400;'"
          @click="activeFilter = tab"
        >
          {{ tab }}
        </button>
      </div>

      <!-- Divider -->
      <div class="border-t border-oretto-ink/8 mb-6 md:mb-8" />

      <!-- Cards -->
      <div class="relative">
        <div
          ref="track"
          class="flex gap-3 md:gap-5 overflow-x-auto scrollbar-hide scroll-smooth"
        >
          <NuxtLink
            v-for="item in filteredItems"
            :key="`${item.category}-${item.id}`"
            :to="item.href"
            class="group cursor-pointer flex-none block"
            :style="cardWidth"
          >
            <!-- Image -->
            <div class="relative w-full overflow-hidden mb-3 bg-oretto-ink/[0.03]" style="aspect-ratio:3/4;">
              <NuxtImg
                v-if="item.image"
                :src="item.image"
                :alt="item.title"
                loading="lazy"
                sizes="sm:70vw md:22vw"
                width="400" height="533"
                class="card-img-primary w-full h-full object-cover transition-all duration-700 group-hover:opacity-0 group-hover:scale-105"
              />
              <NuxtImg
                v-if="item.hoverImage"
                :src="item.hoverImage"
                :alt="item.title"
                loading="lazy"
                sizes="sm:70vw md:22vw"
                width="400" height="533"
                class="card-img-hover absolute inset-0 w-full h-full object-cover opacity-0 scale-105 transition-all duration-700 group-hover:opacity-100 group-hover:scale-100"
              />
            </div>
            <!-- Info -->
            <p class="text-[9px] uppercase text-oretto-muted mb-1" style="font-family:'Instrument Sans',sans-serif;letter-spacing:0.14em;line-height:1;">{{ item.category }}</p>
            <h3 class="text-[12px] md:text-[13px] text-oretto-ink" style="font-family:'Instrument Sans',sans-serif;line-height:1.3;">{{ item.title }}</h3>
          </NuxtLink>
        </div>

        <!-- Prev arrow — desktop only -->
        <button
          class="hidden md:flex absolute -left-3 top-[38%] -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-oretto-ink/10 shadow-sm items-center justify-center hover:bg-oretto-dark hover:text-white hover:border-oretto-dark transition-all duration-200 z-10"
          @click="scroll(-1)"
          aria-label="Previous"
        >
          <svg class="w-3 h-3" viewBox="0 0 12 12" fill="none">
            <path d="M8 2L4 6l4 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>

        <!-- Next arrow — desktop only -->
        <button
          class="hidden md:flex absolute -right-3 top-[38%] -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-oretto-ink/10 shadow-sm items-center justify-center hover:bg-oretto-dark hover:text-white hover:border-oretto-dark transition-all duration-200 z-10"
          @click="scroll(1)"
          aria-label="Next"
        >
          <svg class="w-3 h-3" viewBox="0 0 12 12" fill="none">
            <path d="M4 2l4 4-4 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
const track = ref<HTMLElement | null>(null)
const activeFilter = ref('Clothing')

const filters = ['Clothing', 'Furniture']

const { data: heading } = await useAsyncData('portfolio-heading', () => $fetch('/api/pages/portfolio'), {
  default: () => ({ headingMain: '', headingItalic: '' }),
})

const { data: furnitureItems } = await useAsyncData('portfolio-furniture', () => $fetch<any[]>('/api/furniture'), { default: () => [] })
const { data: clothingItems }  = await useAsyncData('portfolio-clothing',  () => $fetch<any[]>('/api/clothing'),  { default: () => [] })

const PER_CATEGORY = 6

const portfolioItems = computed(() => {
  const furniture = (furnitureItems.value ?? []).slice(0, PER_CATEGORY).map((p: any) => ({
    id: p.id,
    category: 'Furniture',
    title: p.name,
    image:      p.listingImage || p.mainImage || p.heroImage || '',
    hoverImage: p.listingLifestyleImage || '',
    href: `/furniture-detail/${p.slug}`,
    tags: ['Furniture'],
  }))
  const clothing = (clothingItems.value ?? []).slice(0, PER_CATEGORY).map((p: any) => ({
    id: p.id,
    category: 'Clothing',
    title: p.name,
    image:      p.listingImage || p.mainImage || p.heroImage || '',
    hoverImage: p.listingLifestyleImage || '',
    href: `/clothing-detail/${p.slug}`,
    tags: ['Clothing'],
  }))
  // interleave so the strip isn't all-furniture-then-all-clothing
  const merged: typeof furniture = []
  const max = Math.max(furniture.length, clothing.length)
  for (let i = 0; i < max; i++) {
    if (furniture[i]) merged.push(furniture[i])
    if (clothing[i])  merged.push(clothing[i])
  }
  return merged
})

const filteredItems = computed(() =>
  portfolioItems.value.filter(p => p.tags.includes(activeFilter.value))
)

const viewAllHref = computed(() => {
  if (activeFilter.value === 'Furniture') return '/furniture-collections'
  if (activeFilter.value === 'Clothing') return '/clothing-collections'
  return '/furniture-collections'
})

// Responsive card width — set client-side only to avoid SSR mismatch
const cardWidth = ref('width:calc((100% - 60px)/4)')

function updateCardWidth() {
  const w = window.innerWidth
  if (w < 640)  cardWidth.value = 'width:calc((100% - 12px) / 1.6)'
  else if (w < 1024) cardWidth.value = 'width:calc((100% - 24px) / 2.2)'
  else cardWidth.value = 'width:calc((100% - 60px) / 4)'
}

onMounted(() => {
  updateCardWidth()
  window.addEventListener('resize', updateCardWidth, { passive: true })
})
onUnmounted(() => {
  window.removeEventListener('resize', updateCardWidth)
})

function scroll(dir: number) {
  if (!track.value) return
  const cardW = track.value.clientWidth / 4
  track.value.scrollBy({ left: dir * cardW, behavior: 'smooth' })
}
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar { display: none; }
.scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
.card-img-primary { position: relative; z-index: 1; }
.card-img-hover   { position: absolute; inset: 0; z-index: 2; }
</style>
