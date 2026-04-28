<template>
  <section class="w-full relative overflow-hidden" style="height:85vh;min-height:520px;">

    <!-- Main image -->
    <div class="absolute inset-0 w-full h-full">
      <img
        v-for="(img, i) in images"
        :key="img.src"
        :src="img.src"
        :alt="img.label"
        class="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
        :style="{ opacity: active === i ? 1 : 0 }"
      />
    </div>

    <!-- Subtle dark gradient top-left for text legibility -->
    <div class="absolute inset-0 pointer-events-none" style="background:linear-gradient(135deg,rgba(0,0,0,0.52) 0%,rgba(0,0,0,0.12) 45%,transparent 70%);"/>

    <!-- Text overlay — top left -->
    <div
      class="absolute left-5 md:left-[60px]"
      style="top:calc(var(--nav-h) + 20px);opacity:0;transform:translateY(12px);transition:opacity 0.9s ease 0.15s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.15s;"
      :style="visible ? {opacity:'1',transform:'translateY(0)'} : {}"
    >
      <h2 style="font-weight:400;color:#fff;letter-spacing:-0.04em;line-height:1.08;font-size:clamp(28px,3.2vw,48px);">
        <span style="font-family:'Instrument Sans',sans-serif;display:block;">From distance to detail.</span>
        <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;display:block;">Nothing changes.</em>
      </h2>
    </div>

    <!-- Thumbnails — bottom center -->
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
        <img
          :src="img.src"
          :alt="img.label"
          class="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.06]"
        />
      </button>
    </div>

  </section>
</template>

<script setup lang="ts">
const visible = ref(false)
const active  = ref(0)

const images = [
  { src: '/Image3.jpg',  label: 'The Arc Sofa — full view' },
  { src: '/Image1.png',  label: 'Bouclé texture close-up' },
  { src: '/Image4.jpg',  label: 'Warm setting' },
  { src: '/Image9.jpg',  label: 'Accent detail' },
]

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
  width: 88px;
  height: 60px;
  border: 2px solid transparent;
  border-radius: 4px;
  cursor: pointer;
  padding: 0;
  background: none;
  transition: border-color 0.25s, transform 0.25s;
  flex-shrink: 0;
}

.thumb-btn:hover {
  transform: translateY(-3px);
}

.thumb-btn.active {
  border-color: #fff;
}
</style>
