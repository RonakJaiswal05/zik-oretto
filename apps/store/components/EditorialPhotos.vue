<template>
  <section class="w-full grid grid-cols-1 md:grid-cols-2" style="min-height:100svh;">

    <NuxtLink
      v-for="panel in panels"
      :key="panel.type"
      :to="panel.href || `/${panel.type}-collections`"
      class="relative overflow-hidden group block"
      style="min-height:50svh;"
    >
      <NuxtImg
        v-if="panel.image"
        :src="panel.image"
        :alt="(panel.headingMain ?? '') + (panel.headingItalic ?? '')"
        loading="lazy"
        sizes="sm:100vw md:50vw"
        width="900" height="1100"
        class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 absolute inset-0"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
      <div class="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
        <h3 v-rise class="text-white mb-4" style="font-size:clamp(28px,8.2vw,52px);line-height:1.08;letter-spacing:-0.04em;">
          <span style="font-family:'Instrument Sans',sans-serif;font-weight:400;">{{ panel.headingMain }}</span>
          <span style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;">{{ panel.headingItalic }}</span>
        </h3>
        <span class="label-xs text-white border-b border-white/50 pb-0.5 hover:border-white transition-colors duration-200">
          {{ panel.buttonLabel || 'View Lookbook' }}
        </span>
      </div>
    </NuxtLink>

  </section>
</template>

<script setup lang="ts">
interface Panel {
  type:          string
  image:         string | null
  headingMain:   string | null
  headingItalic: string | null
  buttonLabel:   string | null
  href:          string | null
}

const { data } = await useAsyncData<{ furniture: Panel; clothing: Panel }>(
  'homepage-collection-panels',
  () => $fetch('/api/pages/collection-panels'),
)

const panels = computed<Panel[]>(() => {
  if (!data.value) return []
  return [data.value.furniture, data.value.clothing].filter(Boolean)
})
</script>
