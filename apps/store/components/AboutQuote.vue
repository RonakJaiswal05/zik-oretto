<template>
  <section ref="sectionEl" class="w-full relative overflow-hidden" style="background:#111;padding-top:120px;padding-bottom:120px;">

    <!-- Subtle background image -->
    <div class="absolute inset-0" style="opacity:0.08;">
      <NuxtImg src="/Image9.webp" alt="" loading="lazy" class="w-full h-full object-cover" />
    </div>

    <div
      class="relative z-10 px-5 md:px-[60px]"
      style="opacity:0;transform:translateY(16px);transition:opacity 1s ease 0.1s,transform 1s cubic-bezier(0.16,1,0.3,1) 0.1s;"
      :style="visible ? {opacity:'1',transform:'translateY(0)'} : {}"
    >
      <!-- Eyebrow line -->
      <div style="display:flex;align-items:center;gap:16px;margin-bottom:48px;">
        <div style="width:40px;height:1px;background:rgba(255,255,255,0.15);"></div>
        <p style="font-family:'Instrument Sans',sans-serif;font-size:9px;text-transform:uppercase;letter-spacing:0.18em;color:rgba(255,255,255,0.3);">Oretto</p>
        <div style="width:40px;height:1px;background:rgba(255,255,255,0.15);"></div>
      </div>

      <!-- Quote -->
      <p style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;font-size:clamp(24px,3.2vw,52px);color:#fff;letter-spacing:-0.03em;line-height:1.2;max-width:820px;margin:0 auto;text-align:center;">
        "Oretto is not about being different.<br class="hidden md:block"/>
        It is about being exact. Every collection<br class="hidden md:block"/>
        is a way of seeing — measured,<br class="hidden md:block"/>
        intentional, refined."
      </p>

      <!-- Attribution -->
      <div style="display:flex;align-items:center;justify-content:center;gap:16px;margin-top:48px;">
        <div style="width:32px;height:1px;background:rgba(255,255,255,0.2);"></div>
        <p style="font-family:'Instrument Sans',sans-serif;font-size:10px;text-transform:uppercase;letter-spacing:0.14em;color:rgba(255,255,255,0.35);">Reading &amp; lasting</p>
        <div style="width:32px;height:1px;background:rgba(255,255,255,0.2);"></div>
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
