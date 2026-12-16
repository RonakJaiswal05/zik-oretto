<template>
  <section
    ref="sectionEl"
    class="w-full min-h-[80svh] bg-white flex flex-col items-center justify-center text-center px-5 md:px-[27px] py-20 md:py-28"
  >
    <div
      style="opacity:0;transform:translateY(20px);transition:opacity 0.9s ease 0.1s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s;"
      :style="visible ? { opacity:'1', transform:'translateY(0)' } : {}"
    >
      <h2
        v-rise
        style="font-size:clamp(28px,8.2vw,52px);line-height:1.08;letter-spacing:-0.04em;margin-bottom:16px;text-wrap:balance;"
      >
        <span style="font-family:'Instrument Sans',sans-serif;font-weight:400;color:#111111;display:block;">{{ line1 }}</span>
        <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;color:#111111;display:block;">{{ line2 }}</em>
      </h2>

      <p
        class="mx-auto"
        style="font-family:'Instrument Sans',sans-serif;font-size:14px;color:#5E5D5A;line-height:1.7;letter-spacing:-0.01em;margin-bottom:32px;max-width:420px;"
      >{{ sub }}</p>

      <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
        <button type="button" class="cta-pill-dark" @click="open(context)">
          Book Consultation
        </button>
        <a
          v-if="whatsappHref"
          :href="whatsappHref"
          target="_blank"
          rel="noopener"
          class="cta-pill border border-oretto-ink/25 text-oretto-ink hover:bg-oretto-dark hover:text-white hover:border-oretto-dark transition-all duration-200"
        >
          Message on WhatsApp
        </a>
        <NuxtLink
          v-else
          to="/contact"
          class="cta-pill border border-oretto-ink/25 text-oretto-ink hover:bg-oretto-dark hover:text-white hover:border-oretto-dark transition-all duration-200"
        >
          Contact Us
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ line1: string; line2: string; sub: string; context: string }>()

const { open }     = useConsultationModal()
const whatsappHref = await useWhatsappHref()

const sectionEl = ref<HTMLElement | null>(null)
const visible   = ref(false)

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.2 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
})
</script>
