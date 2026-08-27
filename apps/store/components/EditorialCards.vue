<template>
  <section class="w-full bg-white py-5 px-4 md:px-[27px] flex flex-col" style="min-height:100svh;">
    <div class="flex flex-col md:flex-row gap-4 flex-1 min-h-0">
      <NuxtLink
        v-for="card in cards"
        :key="card.type"
        :to="card.href || `/${card.type}-collections`"
        class="relative overflow-hidden group cursor-pointer rounded-xl flex-1"
        style="min-height:280px;"
      >
        <NuxtImg
          :src="card.image"
          :alt="(card.headingPlain ?? '') + ' ' + (card.headingItalic ?? '')"
          loading="lazy"
          sizes="sm:100vw md:50vw"
          width="700" height="960"
          class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          :style="{ objectPosition: card.type === 'clothing' ? 'center 12%' : 'center' }"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
        <div class="absolute inset-0 flex flex-col justify-end p-6 md:p-9">
          <h3 v-rise class="text-white mb-3 md:mb-4" style="font-size:clamp(32px,3.2vw,48px);line-height:1.08;letter-spacing:-0.03em;">
            <span style="font-family:'Instrument Sans',sans-serif;font-weight:400;">{{ card.headingPlain }}</span>&nbsp;<span style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;">{{ card.headingItalic }}</span>
          </h3>
          <p class="text-white/75 mb-5 md:mb-6 max-w-sm" style="font-family:'Instrument Sans',sans-serif;font-size:14px;line-height:1.6;font-weight:400;">{{ card.body }}</p>
          <span class="cta-pill-dark self-start">
            {{ card.cta }}
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" style="flex-shrink:0;">
              <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
        </div>
      </NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Card {
  type:          string
  image:         string | null
  headingPlain:  string | null
  headingItalic: string | null
  body:          string | null
  cta:           string | null
  href:          string | null
}

const { data } = await useAsyncData<{ clothing: Card; furniture: Card }>(
  'homepage-editorial-cards',
  () => $fetch('/api/pages/editorial-cards'),
)

const cards = computed<Card[]>(() => {
  if (!data.value) return []
  return [data.value.clothing, data.value.furniture].filter(Boolean)
})
</script>
