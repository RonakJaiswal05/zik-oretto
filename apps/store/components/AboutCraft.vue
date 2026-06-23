<template>
  <section ref="sectionEl" class="w-full bg-white" style="padding-top:0;padding-bottom:100px;">
    <div
      class="craft-grid"
      style="opacity:0;transform:translateY(18px);transition:opacity 0.9s ease 0.1s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s;"
      :style="visible ? {opacity:'1',transform:'translateY(0)'} : {}"
    >

      <!-- Left — image pair -->
      <div class="craft-images">
        <div class="craft-img-top overflow-hidden" style="border-radius:3px;">
          <NuxtImg src="/Image4.webp" alt="Craft" loading="lazy" sizes="sm:100vw md:50vw" width="700" height="1000" class="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]" />
        </div>
        <div class="craft-img-bottom overflow-hidden" style="border-radius:3px;">
          <NuxtImg src="/Image9.webp" alt="Detail" loading="lazy" class="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]" />
        </div>
      </div>

      <!-- Right — text -->
      <div class="craft-text px-5 md:px-[60px]">
        <p style="font-family:'Instrument Sans',sans-serif;font-size:9px;text-transform:uppercase;letter-spacing:0.16em;color:rgba(17,17,17,0.28);margin-bottom:28px;">{ Craft }</p>

        <h2 style="font-family:'Instrument Sans',sans-serif;font-weight:400;font-size:clamp(22px,2.6vw,38px);letter-spacing:-0.04em;line-height:1.2;color:#111;margin-bottom:28px;max-width:440px;">
          It is about shaping presence, proportion, and permanence — not something that simply
          <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;"> feels right.</em>
        </h2>

        <div style="border-top:1px solid rgba(17,17,17,0.08);margin-bottom:28px;max-width:440px;" />

        <p style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:rgba(17,17,17,0.45);line-height:1.85;letter-spacing:-0.01em;max-width:380px;margin-bottom:16px;">
          Working by hand, in material, in space — we never start from a trend. We start from a question about what a thing should do, how it should stand, and what it says when no one is explaining it.
        </p>

        <p style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:rgba(17,17,17,0.45);line-height:1.85;letter-spacing:-0.01em;max-width:380px;">
          Our makers are chosen for their restraint as much as their skill. The finest work is invisible — you feel it without being able to say why.
        </p>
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
    { threshold: 0.05 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
  setTimeout(() => { visible.value = true }, 1800)
})
</script>

<style scoped>
.craft-grid {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.craft-images {
  width: 100%;
  display: flex;
  gap: 8px;
  padding: 0 20px;
  height: 480px;
}

.craft-img-top {
  flex: 1.2;
  height: 100%;
}

.craft-img-bottom {
  flex: 0.8;
  height: 100%;
}

.craft-text {
  width: 100%;
  padding-top: 60px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

@media (min-width: 768px) {
  .craft-grid {
    flex-direction: row;
    height: 660px;
  }
  .craft-images {
    width: 50%;
    flex-direction: column;
    padding: 0 0 0 60px;
    height: 100%;
    gap: 10px;
    flex-shrink: 0;
  }
  .craft-img-top {
    flex: 1.3;
    width: 100%;
    height: auto;
  }
  .craft-img-bottom {
    flex: 0.7;
    width: 100%;
    height: auto;
  }
  .craft-text {
    flex: 1;
    padding-top: 0;
    padding-left: 80px;
    padding-right: 60px;
  }
}
</style>
