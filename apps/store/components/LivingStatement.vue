<template>
  <section
    ref="sectionEl"
    class="w-full bg-white px-5 md:px-[27px] py-16 md:py-28 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-end"
  >
    <h2
      v-rise
      class="md:col-span-7 text-oretto-ink"
      style="font-size:clamp(28px,8.2vw,52px);line-height:1.08;letter-spacing:-0.04em;font-weight:400;text-wrap:balance;"
    >
      <span style="font-family:'Instrument Sans',sans-serif;display:block;">{{ line1 }}</span>
      <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;display:block;">{{ line2 }}</em>
    </h2>

    <div
      class="md:col-span-4 md:col-start-9"
      style="opacity:0;transform:translateY(14px);transition:opacity 0.9s ease 0.18s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.18s;"
      :style="visible ? { opacity:'1', transform:'translateY(0)' } : {}"
    >
      <p style="font-size:14px;color:#6B6B6B;line-height:1.85;letter-spacing:-0.01em;font-family:'Instrument Sans',sans-serif;max-width:380px;">
        {{ body }}
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ line1: string; line2: string; body: string }>()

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
