<template>
  <section ref="sectionEl" class="w-full bg-white" style="padding-top:80px;padding-bottom:80px;">

    <div
      class="product-grid"
      style="opacity:0;transform:translateY(18px);transition:opacity 0.9s ease 0.1s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s;"
      :style="visible ? {opacity:'1',transform:'translateY(0)'} : {}"
    >

      <!-- LEFT — text -->
      <div class="product-left">
        <p class="label-xs text-oretto-ink/35 mb-6">{ {{ collectionLabel }} }</p>

        <h1 style="font-family:'Instrument Sans',sans-serif;font-weight:400;font-size:clamp(36px,4vw,58px);letter-spacing:-0.04em;line-height:1.06;color:#111;margin-bottom:28px;">
          {{ productName }}
        </h1>

        <p style="font-family:'Instrument Sans',sans-serif;font-size:13.5px;color:rgba(17,17,17,0.5);line-height:1.85;letter-spacing:-0.01em;max-width:420px;margin-bottom:36px;">
          {{ description }}
        </p>

        <div style="border-top:1px solid rgba(17,17,17,0.08);margin-bottom:32px;" />

        <div style="display:flex;gap:32px;margin-bottom:40px;">
          <div v-if="material">
            <p style="font-family:'Instrument Sans',sans-serif;font-size:10px;text-transform:uppercase;letter-spacing:0.13em;color:rgba(17,17,17,0.35);margin-bottom:6px;">Material</p>
            <p style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:#111;letter-spacing:-0.01em;">{{ material }}</p>
          </div>
          <div v-if="dimensions">
            <p style="font-family:'Instrument Sans',sans-serif;font-size:10px;text-transform:uppercase;letter-spacing:0.13em;color:rgba(17,17,17,0.35);margin-bottom:6px;">Dimensions</p>
            <p style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:#111;letter-spacing:-0.01em;">{{ dimensions }}</p>
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:48px;">
          <a href="/contact" class="cta-pill-dark">
            Request a Consultation
            <svg style="width:11px;height:11px;flex-shrink:0;" viewBox="0 0 12 12" fill="none">
              <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
        </div>
      </div>

      <!-- RIGHT — main image -->
      <div class="product-right">
        <div style="position:relative;width:100%;height:100%;overflow:hidden;">
          <NuxtImg
            :src="mainImage"
            :alt="productName"
            loading="lazy"
            class="w-full h-full object-cover transition-all duration-700"
          />
        </div>
      </div>

    </div>

  </section>
</template>

<script setup lang="ts">
const product         = inject<any>('furnitureProduct', null)
const collectionLabel = computed(() => product?.collectionLabel || 'Living Spaces')
const productName     = computed(() => product?.name            || 'The Axis Chair')
const description     = computed(() => product?.description     || 'A space is never filled. It is decided. Long before anything is placed, something defines it. The Axis Chair does not enter the room. It settles it. Everything else follows.')
const mainImage       = computed(() => product?.mainImage       || '/fn1.webp')
const material        = computed(() => product?.material        || 'Bouclé Upholstery')
const dimensions      = computed(() => product?.dimensions      || 'W 82 × D 88 × H 74 cm')

const sectionEl = ref<HTMLElement | null>(null)
const visible   = ref(false)

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.06 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
  setTimeout(() => { visible.value = true }, 1000)
})
</script>

<style scoped>
.product-grid { display: flex; flex-direction: column; gap: 48px; padding: 80px 20px 80px; }
@media (min-width: 768px) { .product-grid { flex-direction: row; gap: 0; padding: 0 60px 0 0; height: 680px; } }
.product-left { width: 100%; padding: 20px 0; }
.product-right { width: 100%; min-height: 420px; }
@media (min-width: 768px) {
  .product-left { width: 46%; padding: 0 60px 0 60px; display: flex; flex-direction: column; justify-content: flex-start; overflow-y: auto; }
  .product-right { width: 54%; height: 100%; border-radius: 4px; overflow: hidden; }
}
</style>
