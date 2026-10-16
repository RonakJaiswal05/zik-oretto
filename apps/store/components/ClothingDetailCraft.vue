<template>
  <section ref="sectionEl" class="w-full relative overflow-hidden" style="height:100vh;height:100svh;">

    <div
      class="absolute inset-x-0 will-change-transform"
      :style="{ top:'-12%', bottom:'-12%', height:'124%', transform:`translateY(${offset}px)` }"
    >
      <NuxtImg :src="craftImage" alt="Craft" loading="lazy" class="w-full h-full object-cover" style="object-position:center 30%;" />
    </div>

    <div class="absolute inset-0" style="background:linear-gradient(120deg,rgba(0,0,0,0.82) 0%,rgba(0,0,0,0.5) 50%,rgba(0,0,0,0.25) 100%);" />

    <div
      class="absolute inset-0 flex flex-col justify-center px-5 md:px-[60px]"
      style="opacity:0;transform:translateY(16px);transition:opacity 0.9s ease 0.15s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.15s;"
      :style="inView ? {opacity:'1',transform:'translateY(0)'} : {}"
    >

      <p class="label-xs mb-6" style="color:rgba(255,255,255,0.42);">{ {{ craftLabel }} }</p>

      <h2 style="font-weight:400;letter-spacing:-0.04em;line-height:1.1;color:#fff;font-size:clamp(28px,4vw,52px);max-width:560px;margin-bottom:20px;">
        {{ craftHeading }}
      </h2>

      <p style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:rgba(255,255,255,0.52);letter-spacing:-0.01em;line-height:1.8;max-width:360px;margin-bottom:36px;">
        {{ craftBody }}
      </p>

      <div>
        <a href="/contact" class="cta-pill border border-white/35 text-white hover:bg-white hover:text-oretto-dark transition-all duration-200">
          {{ craftCta }}
          <svg style="width:11px;height:11px;flex-shrink:0;" viewBox="0 0 12 12" fill="none">
            <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
      </div>

    </div>

  </section>
</template>

<script setup lang="ts">
const product    = inject<any>('clothingProduct', null)
const craftImage   = computed(() => product?.craftImage   || '/ImageCloth2.webp')
const craftLabel   = computed(() => product?.craftLabel   || 'Made with Intention')
const craftHeading = computed(() => product?.craftHeading || 'Before the seam, the intention.')
const craftBody    = computed(() => product?.craftBody    || 'Each piece begins not with fabric but with form. Every dart, every finish, every choice — made once, made right.')
const craftCta     = computed(() => product?.craftCta     || 'Our Process')

const sectionEl = ref<HTMLElement | null>(null)
const offset    = ref(0)
const inView    = ref(false)
let rafId: number

function onScroll() {
  if (window.innerWidth < 768) return
  rafId = requestAnimationFrame(() => {
    if (!sectionEl.value) return
    const rect  = sectionEl.value.getBoundingClientRect()
    const viewH = window.innerHeight
    if (rect.bottom < 0 || rect.top > viewH) return
    offset.value = (rect.top + rect.height / 2 - viewH / 2) * 0.12
  })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { inView.value = true; obs.disconnect() } },
    { threshold: 0.12 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(rafId)
})
</script>
