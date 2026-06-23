<template>
  <div class="w-full" style="overflow-x:clip;">
    <TheNavbar dark-top />
    <ExperienceDetailHero :experience="experience" />
    <ExperienceDetailProducts :current-slug="slug" />
    <TheFooter />
  </div>
</template>

<script setup lang="ts">
import { useExperienceData } from '~/composables/useExperienceData'

const route = useRoute()
const slug  = computed(() => route.params.slug as string)

const { getBySlug } = useExperienceData()
const experience    = computed(() => getBySlug(slug.value))
</script>
