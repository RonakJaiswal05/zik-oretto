<template>
  <section ref="sectionEl" class="w-full bg-white pt-[220px] md:pt-[240px] pb-16 md:pb-20 px-4 md:px-[27px]">

    <!-- Header -->
    <div
      class="flex items-end justify-between mb-6 md:mb-8"
      style="opacity:0;transform:translateY(16px);transition:opacity 0.8s ease 0.05s,transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.05s;"
      :style="visible ? { opacity:'1', transform:'translateY(0)' } : {}"
    >
      <div>
        <p class="label-xs text-oretto-ink/35 mb-3">{ Featured Pieces }</p>
        <h2 style="font-weight:400;letter-spacing:-0.04em;line-height:1.08;color:#111;font-size:clamp(28px,3vw,44px);">
          <span style="font-family:'Instrument Sans',sans-serif;display:block;">Our,</span>
          <em style="font-family:'Playfair Display',serif;font-style:italic;display:block;">Portfolio</em>
        </h2>
      </div>
      <NuxtLink
        to="/clothing-collections"
        class="flex items-center gap-2 text-[10px] uppercase text-oretto-ink/70 hover:text-oretto-ink transition-colors duration-200"
        style="font-family:'Instrument Sans',sans-serif;letter-spacing:0.14em;"
      >
        Shop All
        <svg class="w-3.5 h-3.5" viewBox="0 0 12 12" fill="none">
          <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </NuxtLink>
    </div>

    <!-- Divider -->
    <div
      class="border-t border-oretto-ink/8 mb-6 md:mb-8"
      style="opacity:0;transition:opacity 0.6s ease 0.15s;"
      :style="visible ? { opacity:'1' } : {}"
    />

    <!-- Scrollable card track -->
    <div class="relative">
      <div
        ref="track"
        class="flex gap-3 md:gap-5 overflow-x-auto scrollbar-hide scroll-smooth"
        style="opacity:0;transform:translateY(20px);transition:opacity 0.8s ease 0.2s,transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.2s;"
        :style="visible ? { opacity:'1', transform:'translateY(0)' } : {}"
      >
        <NuxtLink
          v-for="item in pieces"
          :key="item.id"
          :to="`/clothing-detail/${item.slug}`"
          class="group cursor-pointer flex-none block"
          :style="cardWidth"
        >
          <!-- Portrait image -->
          <div class="relative w-full overflow-hidden mb-3 bg-oretto-ink/[0.03]" style="aspect-ratio:3/4;">
            <NuxtImg
              v-if="item.image"
              :src="item.image"
              :alt="item.name"
              loading="lazy"
              class="card-img-primary w-full h-full object-cover object-top transition-all duration-700 group-hover:opacity-0 group-hover:scale-105"
            />
            <NuxtImg
              v-if="item.hoverImage"
              :src="item.hoverImage"
              :alt="item.name"
              loading="lazy"
              class="card-img-hover absolute inset-0 w-full h-full object-cover object-top opacity-0 scale-105 transition-all duration-700 group-hover:opacity-100 group-hover:scale-100"
            />
            <!-- Hover overlay -->
            <div class="absolute inset-0 bg-black/0 group-hover:bg-black/06 transition-colors duration-500" style="z-index:3;" />
            <!-- Quick view -->
            <div class="absolute bottom-0 inset-x-0 flex justify-center pb-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style="z-index:3;">
              <span class="cta-pill bg-white text-oretto-dark text-xs">Quick View</span>
            </div>
          </div>
          <!-- Info -->
          <p class="text-[9px] uppercase text-oretto-muted mb-1" style="font-family:'Instrument Sans',sans-serif;letter-spacing:0.14em;line-height:1;">{{ item.type }}</p>
          <h3 class="text-[12px] md:text-[13px] text-oretto-ink" style="font-family:'Instrument Sans',sans-serif;line-height:1.3;">{{ item.name }}</h3>
        </NuxtLink>
      </div>

      <!-- Prev arrow -->
      <button
        class="hidden md:flex absolute -left-3 top-[38%] -translate-y-1/2 w-8 h-8 rounded-full bg-white border border-oretto-ink/10 shadow-sm items-center justify-center hover:bg-oretto-dark hover:text-white hover:border-oretto-dark transition-all duration-200 z-10"
        @click="scroll(-1)"
        aria-label="Previous"
      >
        <svg class="w-3 h-3" viewBox="0 0 12 12" fill="none">
          <path d="M8 2L4 6l4 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>

      <!-- Next arrow -->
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

  </section>
</template>

<script setup lang="ts">
const sectionEl = ref<HTMLElement | null>(null)
const track     = ref<HTMLElement | null>(null)
const visible   = ref(false)

const { data: clothingItems } = await useAsyncData('clothing-page-collection', () => $fetch<any[]>('/api/clothing'), { default: () => [] })

const pieces = computed(() =>
  (clothingItems.value ?? []).slice(0, 8).map((p: any) => ({
    id:    p.id,
    slug:  p.slug,
    type:  p.categoryName || 'Clothing',
    name:  p.name,
    image:      p.listingImage || p.mainImage || p.heroImage || '',
    hoverImage: p.listingLifestyleImage || '',
  }))
)

const cardWidth = computed(() => {
  if (typeof window === 'undefined') return 'width:calc((100% - 60px)/4)'
  const w = window.innerWidth
  if (w < 640)  return 'width:calc((100% - 12px) / 1.6)'
  if (w < 1024) return 'width:calc((100% - 24px) / 2.2)'
  return 'width:calc((100% - 60px) / 4)'
})

function scroll(dir: number) {
  if (!track.value) return
  const cardW = track.value.clientWidth / 4
  track.value.scrollBy({ left: dir * cardW, behavior: 'smooth' })
}

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.08 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
})
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar { display: none; }
.scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
.card-img-primary { position: relative; z-index: 1; }
.card-img-hover   { position: absolute; inset: 0; z-index: 2; }
</style>
