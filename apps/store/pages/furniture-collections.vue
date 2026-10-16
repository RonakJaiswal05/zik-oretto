<template>
  <div class="w-full" style="overflow-x:clip;">
    <TheNavbar dark-top />

    <!-- Hero -->
    <section class="relative w-full flex items-end" style="height:52vh;min-height:380px;background:#111;">
      <div
        class="absolute inset-0"
        style="opacity:0;transition:opacity 1.2s ease;"
        :style="mounted ? {opacity:'1'} : {}"
      >
        <img :src="panel?.bannerImage || '/Image1.webp'" alt="Furniture collection" class="w-full h-full object-cover" style="object-position:center 78%;opacity:0.55;" />
      </div>
      <div class="relative z-10 px-5 md:px-[60px] pb-12 w-full">
        <p class="label-xs mb-3" style="color:rgba(255,255,255,0.45);">{ Maison }</p>
        <h1 style="font-family:'Instrument Sans',sans-serif;font-weight:400;font-size:clamp(32px,4vw,56px);letter-spacing:-0.04em;color:#fff;line-height:1.08;">
          Furniture
        </h1>
      </div>
    </section>

    <!-- Filter tabs -->
    <div class="sticky top-0 z-20 bg-white border-b border-black/[0.07]">
      <div class="px-5 md:px-[60px] flex items-center gap-0 overflow-x-auto no-scrollbar">
        <button
          v-for="tab in filterTabs"
          :key="String(tab.id)"
          class="filter-tab"
          :class="{ active: activeCategory === tab.id }"
          @click="activeCategory = tab.id"
        >{{ tab.label }}</button>
      </div>
    </div>

    <!-- Grid -->
    <section class="px-5 md:px-[60px] pt-10 pb-16 md:pt-14 md:pb-[100px]">
      <div v-if="pending" class="product-grid">
        <div v-for="i in 6" :key="i" class="animate-pulse bg-neutral-100 rounded" style="aspect-ratio:4/5;" />
      </div>

      <div v-else-if="!(products as any[])?.length" class="py-24 text-center">
        <p style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:rgba(17,17,17,0.4);">
          No pieces in this category yet.
        </p>
      </div>

      <div v-else class="product-grid">
        <NuxtLink
          v-for="p in (products as any[])"
          :key="p.id"
          :to="`/furniture-detail/${p.slug}`"
          class="product-card group"
        >
          <div class="card-img overflow-hidden">
            <!-- Primary listing image -->
            <img
              :src="p.listingImage || p.mainImage || '/Image1.webp'"
              :alt="p.name"
              loading="lazy"
              width="400"
              height="500"
              class="card-img-primary w-full h-full object-cover transition-all duration-700 group-hover:opacity-0 group-hover:scale-[1.04]"
            />
            <!-- Lifestyle hover image (only rendered when available) -->
            <img
              v-if="p.listingLifestyleImage"
              :src="p.listingLifestyleImage"
              :alt="p.name"
              loading="lazy"
              width="400"
              height="500"
              class="card-img-hover absolute inset-0 w-full h-full object-cover opacity-0 scale-[1.04] transition-all duration-700 group-hover:opacity-100 group-hover:scale-100"
            />
          </div>
          <div class="pt-4">
            <p v-if="p.categoryName" class="label-xs text-oretto-ink/35 mb-1.5">{{ p.categoryName }}</p>
            <h2 style="font-family:'Instrument Sans',sans-serif;font-size:14px;color:#111;letter-spacing:-0.02em;line-height:1.4;">{{ p.name }}</h2>
            <p v-if="p.material" style="font-family:'Instrument Sans',sans-serif;font-size:12px;color:rgba(17,17,17,0.4);margin-top:4px;">{{ p.material }}</p>
          </div>
        </NuxtLink>
      </div>
    </section>

    <TheFooter />
  </div>
</template>

<script setup lang="ts">
const mounted        = ref(false)
const activeCategory = ref<number | null>(null)

onMounted(() => { mounted.value = true })

const { data: panels } = await useAsyncData('collection-panels', () => $fetch('/api/pages/collection-panels'))
const panel = computed(() => (panels.value as any)?.furniture ?? null)

const { data: allCategories } = await useAsyncData(
  'furniture-cats',
  () => $fetch('/api/categories', { params: { type: 'furniture' } }),
  { default: () => [] }
)

const filterTabs = computed(() => [
  { id: null as number | null, label: 'All' },
  ...((allCategories.value as any[]) ?? []).map((c: any) => ({ id: c.id as number, label: c.name as string })),
])

const params = computed(() => ({
  category: activeCategory.value !== null ? activeCategory.value : undefined,
}))

const { data: products, pending } = await useAsyncData(
  'furniture-collection',
  () => $fetch('/api/furniture', { params: params.value }),
  { default: () => [], watch: [params] }
)
</script>

<style scoped>
.filter-tab {
  font-family: 'Instrument Sans', sans-serif; font-size: 11px; text-transform: uppercase;
  letter-spacing: 0.1em; color: rgba(17,17,17,0.4); padding: 16px 20px; background: none;
  border: none; border-bottom: 2px solid transparent; cursor: pointer; white-space: nowrap;
  transition: color 0.2s, border-color 0.2s;
}
.filter-tab:hover { color: #111; }
.filter-tab.active { color: #111; border-bottom-color: #111; }
.product-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px 16px; }
@media (min-width: 768px) { .product-grid { grid-template-columns: repeat(3, 1fr); gap: 32px 24px; } }
@media (min-width: 1280px) { .product-grid { grid-template-columns: repeat(4, 1fr); } }
.product-card { display: block; text-decoration: none; cursor: pointer; }
.card-img { aspect-ratio: 4/5; position: relative; overflow: hidden; background: #f5f4f2; }
.card-img-primary { position: relative; z-index: 1; }
.card-img-hover   { position: absolute; inset: 0; z-index: 2; }

/* mobile-type */
@media (max-width: 767px) {
  .filter-tab { font-size: 12px; }
}
</style>
