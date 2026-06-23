<template>
  <section id="portfolio" class="w-full bg-white flex flex-col justify-center overflow-hidden py-16 md:py-0 md:h-screen">
    <div class="px-4 md:px-[27px]">

      <!-- Header row -->
      <div class="flex items-center justify-between mb-6 md:mb-8">
        <h2 v-rise style="font-family:'Instrument Sans',sans-serif;font-size:52px;font-weight:400;letter-spacing:-0.04em;line-height:1.08;color:#111111;">Portfolio</h2>
        <a href="#" class="flex items-center gap-2 text-[10px] uppercase text-oretto-ink/70 hover:text-oretto-ink transition-colors duration-200" style="font-family:'Instrument Sans',sans-serif;letter-spacing:0.14em;">
          View All
          <svg class="w-3.5 h-3.5" viewBox="0 0 12 12" fill="none">
            <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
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
          <div
            v-for="item in filteredItems"
            :key="item.id"
            class="group cursor-pointer flex-none"
            :style="cardWidth"
          >
            <!-- Image -->
            <div class="relative w-full overflow-hidden mb-3" style="aspect-ratio:3/4;">
              <NuxtImg
                :src="item.image"
                :alt="item.title"
                loading="lazy"
                sizes="sm:70vw md:22vw"
                width="400" height="533"
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <!-- Info -->
            <p class="text-[9px] uppercase text-oretto-muted mb-1" style="font-family:'Instrument Sans',sans-serif;letter-spacing:0.14em;line-height:1;">{{ item.category }}</p>
            <h3 class="text-[12px] md:text-[13px] text-oretto-ink" style="font-family:'Instrument Sans',sans-serif;line-height:1.3;">{{ item.title }}</h3>
          </div>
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
const activeFilter = ref('All')

const filters = ['All', 'Clothing', 'Furniture']

const portfolioItems = [
  { id: 1, category: 'Accessories', title: 'Lawns Mini Tote — Blue',  image: '/Lawns mini tote-blue.webp', tags: ['All', 'Accessories'] },
  { id: 2, category: 'Accessories', title: 'Pine Bag — Brown',         image: '/Pine bag BRWN.webp',         tags: ['All', 'Accessories'] },
  { id: 3, category: 'Accessories', title: 'Pine Bag — Taupe',         image: '/Pine bag taupe.webp',        tags: ['All', 'Accessories'] },
  { id: 4, category: 'Accessories', title: 'Pine Bag — White',         image: '/Pine bag WHT.webp',          tags: ['All', 'Accessories'] },
  { id: 5, category: 'Clothing',    title: 'Lace Ruffle Blouse',       image: '/Cloth 1.webp',              tags: ['All', 'Clothing'] },
  { id: 6, category: 'Clothing',    title: 'Paisley Jacquard Jacket',  image: '/cloth 2.webp',              tags: ['All', 'Clothing'] },
  { id: 7, category: 'Clothing',    title: 'Belted Wool Coat',         image: '/cloth 3.webp',              tags: ['All', 'Clothing'] },
  { id: 8, category: 'Clothing',    title: 'Silk Drawstring Dress',    image: '/cloth 4.webp',              tags: ['All', 'Clothing'] },
  { id: 9,  category: 'Furniture', title: 'Lounge Chair — Teal Velvet',  image: '/Image1.webp',  tags: ['All', 'Furniture'] },
  { id: 10, category: 'Furniture', title: 'Dining Table — Glass & Teal', image: '/Image10.webp', tags: ['All', 'Furniture'] },
  { id: 11, category: 'Furniture', title: 'Walnut Sideboard',            image: '/Image9.webp',  tags: ['All', 'Furniture'] },
  { id: 12, category: 'Furniture', title: 'Living & Dining Suite',       image: '/Image8.webp',  tags: ['All', 'Furniture'] },
]

const filteredItems = computed(() =>
  portfolioItems.filter(p => p.tags.includes(activeFilter.value))
)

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
</style>
