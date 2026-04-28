<template>
  <section ref="sectionEl" class="w-full bg-white px-5 md:px-[60px]" style="padding-top:88px;padding-bottom:88px;">

    <div
      style="opacity:0;transform:translateY(16px);transition:opacity 0.9s ease 0.1s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s;"
      :style="visible ? {opacity:'1',transform:'translateY(0)'} : {}"
    >

      <!-- Eyebrow -->
      <div style="display:flex;align-items:center;gap:16px;margin-bottom:40px;">
        <div style="width:40px;height:1px;background:rgba(17,17,17,0.12);"></div>
        <p class="label-xs text-oretto-ink/30">Velburg Inspire</p>
        <div style="width:40px;height:1px;background:rgba(17,17,17,0.12);"></div>
      </div>

      <!-- Quote -->
      <p style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;font-size:clamp(26px,3.5vw,48px);color:#111;letter-spacing:-0.03em;line-height:1.2;text-align:center;max-width:720px;margin:0 auto 56px;">
        "Lean into comfort and find<br class="hidden md:block"/> nothing to resist."
      </p>

      <!-- Divider -->
      <div style="border-top:1px solid rgba(17,17,17,0.08);margin-bottom:40px;" />

      <!-- Thumbnail strip -->
      <div class="tagline-strip">
        <div
          v-for="(img, i) in images"
          :key="i"
          class="tagline-thumb overflow-hidden"
        >
          <img
            :src="img.src"
            :alt="img.label"
            class="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.04]"
          />
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
const sectionEl = ref<HTMLElement | null>(null)
const visible   = ref(false)

const images = [
  { src: '/Image1.webp', label: 'Bouclé texture' },
  { src: '/Image4.webp', label: 'The Axis Chair' },
  { src: '/Image5.webp', label: 'Warm Tones' },
  { src: '/Image9.webp', label: 'Maison Entry' },
]

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.04 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
  setTimeout(() => { visible.value = true }, 1400)
})
</script>

<style scoped>
.tagline-strip {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.tagline-thumb {
  height: 200px;
}

@media (max-width: 767px) {
  .tagline-strip {
    grid-template-columns: repeat(2, 1fr);
  }
  .tagline-thumb {
    height: 160px;
  }
}
</style>
