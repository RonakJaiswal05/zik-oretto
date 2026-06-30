<template>
  <div class="w-full" style="overflow-x:clip;">
    <TheNavbar dark-top />
    <ExperienceDetailHero v-if="experience" :experience="experience" />
    <ExperienceDetailProducts :current-slug="slug" />
    <TheFooter />
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const slug  = computed(() => route.params.slug as string)

const { data: experience } = await useAsyncData(
  () => `experience-${slug.value}`,
  () => $fetch<any>(`/api/experiences/${slug.value}`),
)
</script>
