<template>
  <section ref="sectionEl" class="w-full bg-white overflow-hidden">
    <div class="flex flex-col md:flex-row min-h-[100svh]">

      <!-- Left — editorial copy -->
      <div
        class="flex-none md:w-[45%] flex flex-col justify-center px-5 md:px-[60px] py-20 md:py-0"
        style="opacity:0;transform:translateY(20px);transition:opacity 0.9s ease 0.05s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.05s;"
        :style="visible ? { opacity:'1', transform:'translateY(0)' } : {}"
      >
        <p class="label-xs mb-8" style="color:#A0785A;">Our Philosophy</p>

        <h2
          v-rise
          class="text-oretto-ink mb-8"
          style="font-size:clamp(28px,3.2vw,44px);line-height:1.1;letter-spacing:-0.04em;font-weight:400;"
        >
          <span style="font-family:'Instrument Sans',sans-serif;display:block;">At Oretto, nothing begins</span>
          <span style="font-family:'Instrument Sans',sans-serif;display:block;">with fabric.</span>
          <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;display:block;">It begins with clarity.</em>
        </h2>

        <p style="font-size:13px;color:#6B6B6B;line-height:1.85;letter-spacing:-0.01em;font-family:'Instrument Sans',sans-serif;max-width:340px;">
          The feeling a piece should create — before the first cut, even more. We design for how clothing changes you when you put it on.
        </p>

        <div class="mt-10 flex items-center gap-5">
          <a href="#" class="cta-pill border border-oretto-ink/25 text-oretto-ink hover:bg-oretto-dark hover:text-white hover:border-oretto-dark transition-all duration-200">
            Our Story
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" style="flex-shrink:0;">
              <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
        </div>
      </div>

      <!-- Right — stacked image grid -->
      <div
        class="flex-1 grid grid-cols-2 gap-[3px] p-[3px] md:p-0"
        style="opacity:0;transform:translateX(20px);transition:opacity 0.9s ease 0.2s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.2s;"
        :style="visible ? { opacity:'1', transform:'translateX(0)' } : {}"
      >
        <!-- Top-left: tall portrait -->
        <div class="row-span-2 overflow-hidden" style="min-height:300px;">
          <NuxtImg src="/Image2.webp" alt="Oretto Clothing" loading="lazy" sizes="sm:100vw md:30vw" width="700" height="1000" class="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700" />
        </div>
        <!-- Top-right: short landscape -->
        <div class="overflow-hidden" style="aspect-ratio:1/1;">
          <NuxtImg src="/Image3.webp" alt="Oretto texture" loading="lazy" sizes="sm:100vw md:30vw" width="700" height="700" class="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700" />
        </div>
        <!-- Bottom-right: short landscape -->
        <div class="overflow-hidden" style="aspect-ratio:1/1;">
          <NuxtImg src="/Image9.webp" alt="Oretto fabric" loading="lazy" class="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700" />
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
    { threshold: 0.1 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
})
</script>
