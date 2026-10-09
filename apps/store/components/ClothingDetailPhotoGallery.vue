<template>
  <section class="w-full relative overflow-hidden" style="aspect-ratio:1400/900;max-height:90vh;min-height:360px;">

    <div class="absolute inset-0 w-full h-full">
      <NuxtImg
        v-for="(img, i) in images"
        :key="img.src"
        :src="img.src"
        :alt="img.label"
        loading="lazy"
        class="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
        :style="{ opacity: active === i ? 1 : 0 }"
      />
    </div>

    <div class="absolute inset-0 pointer-events-none" style="background:linear-gradient(135deg,rgba(0,0,0,0.52) 0%,rgba(0,0,0,0.12) 45%,transparent 70%);"/>

    <div
      v-if="product?.galleryHeading || product?.gallerySubheading"
      class="absolute left-5 md:left-[60px]"
      style="top:calc(var(--nav-h) + 20px);opacity:0;transform:translateY(12px);transition:opacity 0.9s ease 0.15s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.15s;"
      :style="visible ? {opacity:'1',transform:'translateY(0)'} : {}"
    >
      <h2 style="font-weight:400;color:#fff;letter-spacing:-0.04em;line-height:1.08;font-size:clamp(28px,3.2vw,48px);">
        <span v-if="product?.galleryHeading" style="font-family:'Instrument Sans',sans-serif;display:block;">{{ product.galleryHeading }}</span>
        <em v-if="product?.gallerySubheading" style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;display:block;">{{ product.gallerySubheading }}</em>
      </h2>
    </div>

    <div
      class="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2"
      style="opacity:0;transition:opacity 0.9s ease 0.3s;"
      :style="visible ? {opacity:'1'} : {}"
    >
      <button
        v-for="(img, i) in images"
        :key="img.src"
        class="thumb-btn overflow-hidden"
        :class="{ active: active === i }"
        @click="active = i"
      >
        <NuxtImg :src="img.src" :alt="img.label" loading="lazy" class="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.06]" />
      </button>
    </div>

  </section>
</template>

<script setup lang="ts">
const product = inject<any>('clothingProduct', null)

const defaultImages = [
  { src: '/Cloth 1.webp', label: 'Front view' },
  { src: '/cloth 2.webp', label: 'Side angle' },
  { src: '/cloth 3.webp', label: 'Detail' },
]
const images = computed(() =>
  product?.photoGallery?.length ? product.photoGallery : defaultImages
)

const visible = ref(false)
const active  = ref(0)

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.04 }
  )
  const el = document.querySelector('section')
  if (el) obs.observe(el)
  setTimeout(() => { visible.value = true }, 800)
})
</script>

<style scoped>
.thumb-btn {
  width: 88px; height: 60px; border: 2px solid transparent; border-radius: 4px;
  cursor: pointer; padding: 0; background: none; transition: border-color 0.25s, transform 0.25s; flex-shrink: 0;
}
.thumb-btn:hover { transform: translateY(-3px); }
.thumb-btn.active { border-color: #fff; }
@media (max-width: 639px) {
  section { aspect-ratio: auto !important; min-height: 66svh !important; max-height: none !important; }
  .thumb-btn { width: 60px; height: 42px; }
}
</style>
