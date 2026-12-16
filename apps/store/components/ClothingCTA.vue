<template>
  <section
    ref="sectionEl"
    class="w-full bg-white flex flex-col items-center justify-center text-center px-5 md:px-[27px] py-16 md:py-20"
    style="min-height:60vh;"
  >
    <div
      style="opacity:0;transform:translateY(20px);transition:opacity 0.9s ease 0.1s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s;"
      :style="visible ? { opacity:'1', transform:'translateY(0)' } : {}"
    >

      <p class="label-xs text-oretto-ink/35 mb-6">Oretto Clothing</p>

      <h2 style="font-size:clamp(28px,3.5vw,52px);line-height:1.08;letter-spacing:-0.04em;margin-bottom:16px;font-weight:400;">
        <span style="font-family:'Instrument Sans',sans-serif;color:#111;display:block;">If it feels right,</span>
        <em style="font-family:'Playfair Display',serif;font-style:italic;color:#111;display:block;">it is.</em>
      </h2>

      <p style="font-family:'Instrument Sans',sans-serif;font-size:14px;color:#6B6B6B;line-height:1.7;letter-spacing:-0.01em;margin-bottom:6px;">
        Clothing that changes how a room feels when you walk into it.
      </p>
      <p style="font-family:'Instrument Sans',sans-serif;font-size:14px;color:#6B6B6B;line-height:1.7;letter-spacing:-0.01em;margin-bottom:36px;">
        Only to recognize it.
      </p>

      <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
        <button type="button" class="cta-pill border border-oretto-ink/25 text-oretto-ink hover:bg-oretto-dark hover:text-white hover:border-oretto-dark transition-all duration-200" @click="openModal">
          Book a Styling Session
        </button>
        <NuxtLink to="/clothing-collections" class="cta-pill border border-oretto-ink/25 text-oretto-ink hover:bg-oretto-dark hover:text-white hover:border-oretto-dark transition-all duration-200">
          Explore Collection
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" style="flex-shrink:0;">
            <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </NuxtLink>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
const sectionEl = ref<HTMLElement | null>(null)
const visible   = ref(false)

const { open } = useConsultationModal()
function openModal() { open('Styling Session') }

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.2 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
})
</script>
