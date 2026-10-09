<template>
  <section
    ref="sectionEl"
    class="w-full bg-white px-5 md:px-[27px] py-16 md:py-24 flex flex-col md:flex-row items-start gap-8 md:gap-20"
  >

    <!-- Left — logo anchored to top-left -->
    <div
      class="flex-none pt-1"
      style="opacity:0;transform:translateY(18px);transition:opacity 0.9s ease 0.05s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.05s;"
      :style="visible ? { opacity:'1', transform:'translateY(0)' } : {}"
    >
      <OrettoLogo class="text-oretto-dark" style="height:clamp(64px,18vw,120px);width:auto;" />
    </div>

    <!-- Right — Our Ethos label + quote + body -->
    <div
      class="flex-1 w-full text-left md:text-right"
      style="opacity:0;transform:translateY(14px);transition:opacity 0.9s ease 0.18s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.18s;"
      :style="visible ? { opacity:'1', transform:'translateY(0)' } : {}"
    >
      <p class="label-xs mb-6 md:mb-10 text-left md:text-right" style="color:#A0785A;">Our Ethos</p>

      <h2
        v-rise
        class="text-oretto-ink mb-6"
        style="font-size:clamp(28px,8.2vw,52px);line-height:1.08;letter-spacing:-0.04em;font-weight:400;"
      >
        <span style="font-family:'Instrument Sans',sans-serif;display:block;">At Oretto, furniture</span>
        <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;display:block;">is refined to its essence.</em>
      </h2>

      <p style="font-size:13px;color:#6B6B6B;line-height:1.85;letter-spacing:-0.01em;font-family:'Instrument Sans',sans-serif;max-width:340px;" class="md:ml-auto">
        Shaped with restraint and intention, every piece settles into a space with quiet certainty — nothing added, nothing unnecessary, only what belongs.
      </p>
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
