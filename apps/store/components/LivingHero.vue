<template>
  <section class="relative w-full h-[100svh] overflow-hidden">

    <!-- Parallax media: the furniture film, or a still render -->
    <div
      class="absolute inset-x-0 will-change-transform"
      :style="{ top: '-15%', bottom: '-15%', height: '130%', transform: `translateY(${offset}px)` }"
    >
      <video v-if="!image" ref="videoEl" autoplay muted loop playsinline aria-hidden="true" tabindex="-1" poster="/table-poster.webp" class="w-full h-full object-cover object-center">
        <source v-if="heroVideo" :src="heroVideo" type="video/mp4" />
        <template v-else>
          <source src="/table.webm" type="video/webm" />
          <source src="/table.mp4" type="video/mp4" />
        </template>
      </video>
      <img
        v-else
        :src="image"
        :srcset="imageSrcset"
        sizes="100vw"
        :alt="imageAlt || ''"
        fetchpriority="high"
        class="w-full h-full object-cover object-center"
      />
    </div>

    <!-- Gradients -->
    <div class="absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-transparent pointer-events-none" />
    <div class="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

    <!-- Copy, bottom left -->
    <div class="absolute bottom-20 md:bottom-16 left-5 md:left-[27px] right-5 md:right-auto max-w-xl">
      <h1 v-rise class="text-white mb-6 md:mb-7" style="font-size:clamp(36px,10.5vw,52px);line-height:1.08;letter-spacing:-0.04em;text-wrap:balance;">
        <span style="font-family:'Instrument Sans',sans-serif;font-weight:400;display:block;">{{ line1 }}</span>
        <span style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;display:block;">{{ line2 }}</span>
      </h1>
      <div class="flex flex-wrap items-center gap-3">
        <button type="button" class="cta-pill bg-white text-oretto-dark border border-white hover:bg-transparent hover:text-white transition-all duration-200" @click="open(context)">
          Book Consultation
        </button>
        <NuxtLink v-if="secondary" :to="secondary.to" class="cta-pill border border-white/40 text-white hover:bg-white hover:text-oretto-dark transition-all duration-200">
          {{ secondary.label }}
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true" style="flex-shrink:0;">
            <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </NuxtLink>
      </div>
    </div>

  </section>
</template>

<script setup lang="ts">
const props = defineProps<{
  line1:      string
  line2:      string
  /** Modal context for "Book Consultation", e.g. "Oretto Living" */
  context:    string
  /** A still image instead of the furniture film */
  image?:     string
  imageSrcset?: string
  imageAlt?:  string
  secondary?: { label: string; to: string }
}>()

const { open } = useConsultationModal()
const offset   = ref(0)
let rafId = 0

// Same film the furniture page uses (set in the admin's collection panels); not needed for a still
const { data: panels } = props.image
  ? { data: ref(null) }
  : await useAsyncData('collection-panels', () => $fetch('/api/pages/collection-panels'))
const heroVideo = computed(() => (panels.value as any)?.furniture?.heroVideo || null)
const videoEl   = ref<HTMLVideoElement | null>(null)

function onScroll() {
  if (window.innerWidth < 768) return
  cancelAnimationFrame(rafId)
  rafId = requestAnimationFrame(() => { offset.value = window.scrollY * 0.4 })
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Hold the film on its first frame
    videoEl.value?.pause()
    return
  }
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(rafId)
})
</script>
