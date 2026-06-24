<template>
  <section ref="sectionEl" class="w-full bg-white" style="padding-top:80px;padding-bottom:80px;">

    <div
      class="secondary-grid"
      style="opacity:0;transform:translateY(18px);transition:opacity 0.9s ease 0.1s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s;"
      :style="visible ? {opacity:'1',transform:'translateY(0)'} : {}"
    >

      <!-- LEFT — image -->
      <div class="sec-img">
        <div style="position:relative;width:100%;height:100%;overflow:hidden;">
          <NuxtImg
            :src="editorialImage"
            :alt="editorialHeading"
            loading="lazy"
            class="w-full h-full object-cover transition-all duration-700"
          />
        </div>
      </div>

      <!-- RIGHT — text -->
      <div class="sec-text">
        <p class="label-xs text-oretto-ink/35 mb-6">{ Interiors }</p>

        <h2 style="font-family:'Instrument Sans',sans-serif;font-weight:400;font-size:clamp(28px,3vw,46px);letter-spacing:-0.04em;line-height:1.1;color:#111;margin-bottom:24px;">
          {{ editorialHeading }}
        </h2>

        <p style="font-family:'Instrument Sans',sans-serif;font-size:13.5px;color:rgba(17,17,17,0.5);line-height:1.85;letter-spacing:-0.01em;max-width:380px;margin-bottom:40px;">
          {{ editorialBody }}
        </p>

        <a
          :href="editorialLink"
          class="inline-flex items-center gap-2"
          style="font-family:'Instrument Sans',sans-serif;font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:#111;"
        >
          View Piece
          <svg style="width:11px;height:11px;" viewBox="0 0 12 12" fill="none">
            <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
const product          = inject<any>('furnitureProduct', null)
const editorialImage   = computed(() => product?.editorialImage   || '/fb2.webp')
const editorialHeading = computed(() => product?.editorialHeading || 'The Hearth Schmitt.')
const editorialBody    = computed(() => product?.editorialBody    || 'Conceived for rooms that refuse to be ordinary. The Hearth Schmitt carries its weight in silence — its silhouette a quiet statement, its construction a long conversation between craft and restraint.')
const editorialLink    = computed(() => product?.editorialLink    || '#')

const sectionEl = ref<HTMLElement | null>(null)
const visible   = ref(false)
onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.04 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
  setTimeout(() => { visible.value = true }, 1400)
})
</script>

<style scoped>
.secondary-grid { display: flex; flex-direction: column; gap: 48px; padding: 80px 20px; }
@media (min-width: 768px) { .secondary-grid { flex-direction: row; gap: 0; padding: 0 0 0 60px; height: 680px; } }
.sec-img { width: 100%; height: 480px; }
.sec-text { width: 100%; padding: 20px 0; display: flex; flex-direction: column; justify-content: center; }
@media (min-width: 768px) {
  .sec-img { width: 54%; height: 100%; border-radius: 4px; flex-shrink: 0; }
  .sec-text { width: 46%; padding: 0 60px; display: flex; flex-direction: column; justify-content: flex-start; }
}
</style>
