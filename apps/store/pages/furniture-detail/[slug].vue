<template>
  <div v-if="product" class="w-full" style="overflow-x:clip;">
    <TheNavbar />
    <FurnitureDetailHero />
    <FurnitureDetailProduct />
    <FurnitureDetailSecondary />
    <FurnitureDetailPhotoGallery />
    <FurnitureDetailSpecs />
    <FurnitureDetailGallery />
    <FurnitureDetailCTA />
    <FurnitureDetailCraft />
    <FurnitureDetailRelated />
    <TheFooter />
  </div>
  <div v-else-if="status === 'error'" class="min-h-[100svh] flex items-center justify-center">
    <div class="text-center">
      <p style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:rgba(17,17,17,0.4);margin-bottom:20px;">
        This piece could not be found.
      </p>
      <NuxtLink to="/furniture-collections" style="font-family:'Instrument Sans',sans-serif;font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#111;">
        View All Furniture →
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()

const { data: product, status } = await useAsyncData(
  `furniture-${route.params.slug}`,
  () => $fetch(`/api/furniture/${route.params.slug}`)
)

if (product.value) {
  provide('furnitureProduct', product.value)
}

useHead({
  title: product.value ? `${product.value.name} — Oretto` : 'Oretto',
  meta: [
    { name: 'description', content: product.value?.description || '' },
    { property: 'og:image', content: product.value?.heroImage || product.value?.mainImage || '' },
  ],
})
</script>
