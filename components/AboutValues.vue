<template>
  <section ref="sectionEl" class="w-full bg-white px-5 md:px-[60px]" style="padding-top:100px;padding-bottom:100px;">
    <div
      style="opacity:0;transform:translateY(16px);transition:opacity 0.9s ease 0.1s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s;"
      :style="visible ? {opacity:'1',transform:'translateY(0)'} : {}"
    >

      <!-- Statement -->
      <div style="max-width:760px;margin-bottom:56px;">
        <p style="font-family:'Instrument Sans',sans-serif;font-size:9px;text-transform:uppercase;letter-spacing:0.16em;color:rgba(17,17,17,0.28);margin-bottom:24px;">{ Point of View }</p>
        <h2 style="font-family:'Instrument Sans',sans-serif;font-weight:400;font-size:clamp(22px,2.8vw,42px);letter-spacing:-0.04em;line-height:1.2;color:#111;">
          We do not define taste. Taste defines itself — through recognition of what is chosen,
          <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;"> and what is left behind.</em>
        </h2>
      </div>

      <!-- Divider -->
      <div style="border-top:1px solid rgba(17,17,17,0.08);margin-bottom:48px;" />

      <!-- Image row -->
      <div class="values-grid">
        <div
          v-for="item in images"
          :key="item.label"
          class="values-item overflow-hidden"
          style="border-radius:3px;"
        >
          <img
            :src="item.src"
            :alt="item.label"
            class="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.04]"
          />
        </div>
      </div>

      <!-- Labels row -->
      <div class="values-labels">
        <div
          v-for="item in images"
          :key="'l-'+item.label"
          style="flex:1;"
        >
          <p style="font-family:'Instrument Sans',sans-serif;font-size:9px;text-transform:uppercase;letter-spacing:0.13em;color:rgba(17,17,17,0.3);margin-top:14px;">
            {{ item.label }}
          </p>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
const sectionEl = ref<HTMLElement | null>(null)
const visible   = ref(false)

const images = [
  { src: '/Image11.webp', label: 'Considered Form'  },
  { src: '/Image5.webp',  label: 'Material Honesty' },
  { src: '/Image12.webp', label: 'Lasting Detail'   },
]

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.05 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
  setTimeout(() => { visible.value = true }, 1800)
})
</script>

<style scoped>
.values-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
  height: 360px;
}

.values-labels {
  display: flex;
  gap: 10px;
}

@media (min-width: 640px) {
  .values-grid {
    grid-template-columns: repeat(3, 1fr);
    height: 400px;
  }
}
</style>
