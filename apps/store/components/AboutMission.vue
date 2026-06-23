<template>
  <section ref="sectionEl" class="w-full bg-white" style="padding-top:100px;padding-bottom:100px;">
    <div
      class="mission-grid px-5 md:px-[60px]"
      style="opacity:0;transform:translateY(18px);transition:opacity 0.9s ease 0.1s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s;"
      :style="visible ? {opacity:'1',transform:'translateY(0)'} : {}"
    >

      <!-- Left — text -->
      <div class="mission-text">
        <p style="font-family:'Instrument Sans',sans-serif;font-size:9px;text-transform:uppercase;letter-spacing:0.16em;color:rgba(17,17,17,0.28);margin-bottom:28px;">{ Our Purpose }</p>

        <p style="font-family:'Instrument Sans',sans-serif;font-weight:400;font-size:clamp(18px,2vw,26px);letter-spacing:-0.03em;line-height:1.4;color:#111;margin-bottom:32px;max-width:480px;">
          We don't create for everyone. We create for those who already know. Every space we shape reflects a distinct point of view — not driven by style or data, but by clarity.
        </p>

        <div style="border-top:1px solid rgba(17,17,17,0.08);margin-bottom:32px;max-width:480px;" />

        <p style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:rgba(17,17,17,0.45);line-height:1.85;letter-spacing:-0.01em;max-width:400px;margin-bottom:40px;">
          We approach every collection and every interior with the same question: what is actually necessary? What remains when everything superfluous is removed. The answer, always, is something that endures.
        </p>

        <NuxtLink to="/furniture" class="inline-flex items-center gap-2"
          style="font-family:'Instrument Sans',sans-serif;font-size:10px;text-transform:uppercase;letter-spacing:0.13em;color:#111;border-bottom:1px solid rgba(17,17,17,0.2);padding-bottom:3px;">
          Explore collections
          <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
            <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </NuxtLink>
      </div>

      <!-- Right — image -->
      <div class="mission-image">
        <div style="width:100%;height:100%;overflow:hidden;border-radius:3px;">
          <img
            src="/Image8.webp"
            alt="Oretto interiors"
            class="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
          />
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
const sectionEl = ref<HTMLElement | null>(null)
const visible   = ref(false)
onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.06 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
  setTimeout(() => { visible.value = true }, 1600)
})
</script>

<style scoped>
.mission-grid {
  display: flex;
  flex-direction: column;
  gap: 60px;
}

.mission-text {
  width: 100%;
}

.mission-image {
  width: 100%;
  height: 480px;
}

@media (min-width: 768px) {
  .mission-grid {
    flex-direction: row;
    align-items: center;
    gap: 80px;
  }
  .mission-text {
    width: 50%;
    flex-shrink: 0;
  }
  .mission-image {
    flex: 1;
    height: 560px;
  }
}
</style>
