<template>
  <section ref="sectionEl" class="w-full bg-white px-5 md:px-[60px]" style="padding-top:120px;padding-bottom:120px;">
    <div
      style="opacity:0;transform:translateY(16px);transition:opacity 0.9s ease 0.1s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s;"
      :style="visible ? {opacity:'1',transform:'translateY(0)'} : {}"
    >

      <div class="contact-inner">

        <!-- Left -->
        <div class="contact-left">
          <p style="font-family:'Instrument Sans',sans-serif;font-size:9px;text-transform:uppercase;letter-spacing:0.16em;color:rgba(17,17,17,0.28);margin-bottom:24px;">{ Stay Aligned }</p>
          <h2 style="font-family:'Instrument Sans',sans-serif;font-weight:400;font-size:clamp(28px,3.5vw,52px);letter-spacing:-0.04em;line-height:1.1;color:#111;margin-bottom:20px;">
            Still aligned,<br>
            <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;">not rethought.</em>
          </h2>
          <p style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:rgba(17,17,17,0.45);line-height:1.85;letter-spacing:-0.01em;max-width:360px;margin-bottom:40px;">
            We work with a small number of clients and collaborators. If something in this resonates, we would like to hear from you.
          </p>

          <a href="mailto:hello@oretto.com"
            style="font-family:'Instrument Sans',sans-serif;font-size:10px;text-transform:uppercase;letter-spacing:0.13em;color:#111;"
            class="inline-flex items-center gap-2 border-b border-black/20 pb-1 hover:opacity-50 transition-opacity duration-200"
          >
            hello@oretto.com
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
              <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
        </div>

        <!-- Right — image -->
        <div class="contact-image overflow-hidden" style="border-radius:3px;">
          <img
            src="/Image12.webp"
            alt="Oretto atelier"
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
    { threshold: 0.05 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
  setTimeout(() => { visible.value = true }, 1800)
})
</script>

<style scoped>
.contact-inner {
  display: flex;
  flex-direction: column;
  gap: 60px;
}

.contact-left {
  width: 100%;
}

.contact-image {
  width: 100%;
  height: 400px;
}

@media (min-width: 768px) {
  .contact-inner {
    flex-direction: row;
    align-items: center;
    gap: 100px;
  }
  .contact-left {
    flex: 1;
  }
  .contact-image {
    width: 420px;
    height: 520px;
    flex-shrink: 0;
  }
}
</style>
