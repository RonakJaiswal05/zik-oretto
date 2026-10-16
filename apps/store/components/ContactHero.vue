<template>
  <section class="relative w-full overflow-hidden" style="height:55vh;min-height:340px;">

    <!-- Background image -->
    <div
      class="absolute inset-x-0 will-change-transform"
      :style="{ top:'-10%', bottom:'-10%', height:'120%', transform:`translateY(${offset * 0.3}px)` }"
    >
      <img
        src="/Image9.webp"
        alt="Contact Oretto"
        class="w-full h-full object-cover object-center"
      />
    </div>

    <!-- Dark overlay -->
    <div class="absolute inset-0" style="background:rgba(0,0,0,0.38);" />

    <!-- Navbar blur band -->
    <div class="absolute inset-x-0 top-0 h-24 z-10"
         style="background:linear-gradient(to bottom,rgba(0,0,0,0.3) 0%,transparent 100%);" />

    <!-- Centered title -->
    <div
      class="absolute inset-0 flex items-center justify-center z-10"
      style="opacity:0;transform:translateY(12px);transition:opacity 0.8s ease 0.15s,transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.15s;"
      :style="ready ? { opacity:'1', transform:'translateY(0)' } : {}"
    >
      <h1 style="font-weight:400;letter-spacing:-0.03em;line-height:1.1;color:#fff;font-size:clamp(36px,4vw,58px);">
        <span style="font-family:'Instrument Sans',sans-serif;">Contact </span>
        <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;">Us</em>
      </h1>
    </div>

  </section>
</template>

<script setup lang="ts">
const offset = ref(0)
const ready  = ref(false)
let rafId: number

function onScroll() {
  if (window.innerWidth < 768) return
  rafId = requestAnimationFrame(() => { offset.value = window.scrollY })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  requestAnimationFrame(() => { ready.value = true })
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(rafId)
})
</script>
