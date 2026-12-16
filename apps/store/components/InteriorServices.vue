<template>
  <section ref="sectionEl" class="w-full bg-white px-5 md:px-[27px] py-16 md:py-28">
    <div class="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-10">
      <h2
        v-rise
        class="md:col-span-6 text-oretto-ink"
        style="font-size:clamp(28px,8.2vw,52px);line-height:1.08;letter-spacing:-0.04em;font-weight:400;text-wrap:balance;"
      >
        <span style="font-family:'Instrument Sans',sans-serif;display:block;">One studio,</span>
        <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;display:block;">from first sketch to finished room.</em>
      </h2>

      <dl class="md:col-span-5 md:col-start-8 grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10 self-end">
        <div
          v-for="(item, i) in services"
          :key="item.term"
          class="border-t border-oretto-ink/12 pt-5"
          style="opacity:0;transform:translateY(14px);"
          :style="visible
            ? { opacity:'1', transform:'translateY(0)', transition:`opacity 0.85s ease ${0.15 + i * 0.12}s, transform 0.85s cubic-bezier(0.16,1,0.3,1) ${0.15 + i * 0.12}s` }
            : { transition:'none' }"
        >
          <dt style="font-family:'Instrument Sans',sans-serif;font-size:18px;color:#111;letter-spacing:-0.03em;margin-bottom:10px;">{{ item.term }}</dt>
          <dd style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:#6B6B6B;line-height:1.8;letter-spacing:-0.01em;">{{ item.text }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<script setup lang="ts">
const services = [
  { term: 'Design',    text: 'Layout, materials, light and furniture, resolved together.' },
  { term: 'Execution', text: 'The design taken from drawings to a finished space.' },
]

const sectionEl = ref<HTMLElement | null>(null)
const visible   = ref(false)

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.15 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
})
</script>
