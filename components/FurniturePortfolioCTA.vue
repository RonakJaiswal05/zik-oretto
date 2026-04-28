<template>
  <section
    ref="sectionEl"
    class="w-full bg-white flex flex-col items-center justify-center text-center px-5 md:px-[60px]"
    style="padding-top:96px;padding-bottom:96px;"
  >
    <div
      style="opacity:0;transform:translateY(20px);transition:opacity 0.9s ease 0.08s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.08s;"
      :style="visible ? { opacity:'1', transform:'translateY(0)' } : {}"
    >

      <!-- Eyebrow divider -->
      <div style="display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:36px;">
        <div style="width:40px;height:1px;background:rgba(17,17,17,0.12);"></div>
        <p class="label-xs text-oretto-ink/30">Oretto</p>
        <div style="width:40px;height:1px;background:rgba(17,17,17,0.12);"></div>
      </div>

      <h2 style="font-weight:400;letter-spacing:-0.04em;line-height:1.08;color:#111;font-size:clamp(32px,4vw,52px);margin-bottom:18px;">
        <span style="font-family:'Instrument Sans',sans-serif;display:block;">If it feels right,</span>
        <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;display:block;">it is.</em>
      </h2>

      <p style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:rgba(17,17,17,0.45);line-height:1.75;letter-spacing:-0.01em;margin-bottom:4px;">
        You don't need to be convinced.
      </p>
      <p style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:rgba(17,17,17,0.45);line-height:1.75;letter-spacing:-0.01em;margin-bottom:36px;">
        Only to recognize it.
      </p>

      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px;">
        <a href="/contact" class="cta-pill border border-oretto-ink/20 text-oretto-dark hover:bg-oretto-dark hover:text-white hover:border-oretto-dark transition-all duration-200">
          Book a Consultation
        </a>
        <a href="/furniture" class="cta-pill border border-oretto-ink/20 text-oretto-dark hover:bg-oretto-dark hover:text-white hover:border-oretto-dark transition-all duration-200">
          Explore Our Catalog
          <svg style="width:11px;height:11px;flex-shrink:0;" viewBox="0 0 12 12" fill="none">
            <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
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
  // Fallback — always visible after 1.2s regardless of scroll position
  setTimeout(() => { visible.value = true }, 1200)
})
</script>
