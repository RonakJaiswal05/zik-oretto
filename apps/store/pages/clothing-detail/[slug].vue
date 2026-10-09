<template>
  <div v-if="product" class="w-full" style="overflow-x:clip;">
    <TheNavbar />
    <ClothingDetailHero />
    <ClothingDetailProduct />
    <ClothingDetailSecondary />
    <ClothingDetailPhotoGallery />
    <ClothingDetailSpecs />
    <ClothingDetailGallery />
    <ClothingDetailCTA />
    <ClothingDetailCraft />
    <ClothingDetailRelated />
    <TheFooter />
  </div>
  <div v-else-if="status === 'error'" class="min-h-[100svh] flex items-center justify-center">
    <div class="text-center">
      <p style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:rgba(17,17,17,0.4);margin-bottom:20px;">
        This piece could not be found.
      </p>
      <NuxtLink to="/clothing-collections" style="font-family:'Instrument Sans',sans-serif;font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#111;">
        View All Clothing →
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()

const { data: product, status } = await useAsyncData(
  `clothing-${route.params.slug}`,
  () => $fetch(`/api/clothing/${route.params.slug}`)
)

if (product.value) {
  provide('clothingProduct', product.value)
}

useHead({
  title: product.value ? `${product.value.name} — Oretto` : 'Oretto',
  meta: [
    { name: 'description', content: product.value?.description || '' },
    { property: 'og:image', content: product.value?.heroImage || product.value?.mainImage || '' },
  ],
})
</script>
