<template>
  <section ref="sectionEl" class="w-full bg-white px-5 md:px-[60px]" style="padding-top:0;padding-bottom:100px;">
    <div
      style="opacity:0;transform:translateY(16px);transition:opacity 0.9s ease 0.1s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s;"
      :style="visible ? {opacity:'1',transform:'translateY(0)'} : {}"
    >

      <!-- Heading row -->
      <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:28px;flex-wrap:wrap;gap:16px;">
        <div>
          <p style="font-family:'Instrument Sans',sans-serif;font-size:9px;text-transform:uppercase;letter-spacing:0.16em;color:rgba(17,17,17,0.28);margin-bottom:14px;">{ Making }</p>
          <h3 style="font-family:'Instrument Sans',sans-serif;font-weight:400;font-size:clamp(20px,2.2vw,32px);letter-spacing:-0.04em;color:#111;line-height:1.1;">
            Behind the work.
          </h3>
        </div>
        <p style="font-family:'Instrument Sans',sans-serif;font-size:12.5px;color:rgba(17,17,17,0.38);letter-spacing:-0.01em;line-height:1.75;max-width:320px;text-align:right;">
          Each process is chosen for what it preserves — not what it speeds up.
        </p>
      </div>

      <!-- Divider -->
      <div style="border-top:1px solid rgba(17,17,17,0.08);margin-bottom:28px;" />

      <!-- 3-image grid -->
      <div class="process-grid">
        <div
          v-for="item in steps"
          :key="item.label"
          class="process-item"
        >
          <div class="process-img overflow-hidden" style="border-radius:3px;">
            <img
              :src="item.src"
              :alt="item.label"
              class="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
          <div style="padding-top:16px;">
            <p style="font-family:'Instrument Sans',sans-serif;font-size:9px;text-transform:uppercase;letter-spacing:0.14em;color:rgba(17,17,17,0.3);margin-bottom:6px;">{{ item.tag }}</p>
            <p style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:#111;letter-spacing:-0.01em;">{{ item.label }}</p>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
const sectionEl = ref<HTMLElement | null>(null)
const visible   = ref(false)

const steps = [
  { src: '/Image10.webp', tag: '01 — Pattern',   label: 'Every cut begins on paper.' },
  { src: '/Image1.webp',  tag: '02 — Material',  label: 'Selected for weight and fall.' },
  { src: '/Image3.webp',  tag: '03 — Finish',    label: 'Hand-pressed. Never rushed.' },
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
.process-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
}

.process-img {
  height: 300px;
}

@media (min-width: 640px) {
  .process-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  .process-img {
    height: 360px;
  }
}
</style>
