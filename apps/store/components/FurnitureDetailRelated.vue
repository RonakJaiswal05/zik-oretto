<template>
  <section ref="sectionEl" class="w-full bg-white px-5 md:px-[60px]" style="padding-top:80px;padding-bottom:88px;">

    <div
      style="opacity:0;transform:translateY(16px);transition:opacity 0.9s ease 0.1s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s;"
      :style="visible ? {opacity:'1',transform:'translateY(0)'} : {}"
    >

      <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:32px;flex-wrap:wrap;gap:16px;">
        <div>
          <p class="label-xs text-oretto-ink/35 mb-3">{ Maison &amp; Co }</p>
          <h3 style="font-family:'Instrument Sans',sans-serif;font-weight:400;font-size:clamp(22px,2.4vw,34px);letter-spacing:-0.04em;color:#111;">
            You may also like.
          </h3>
        </div>
        <a href="/furniture-collections" class="inline-flex items-center gap-2" style="font-family:'Instrument Sans',sans-serif;font-size:10px;text-transform:uppercase;letter-spacing:0.12em;color:rgba(17,17,17,0.4);">
          View All
          <svg style="width:10px;height:10px;" viewBox="0 0 12 12" fill="none">
            <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
      </div>

      <div style="border-top:1px solid rgba(17,17,17,0.08);margin-bottom:28px;" />

      <div v-if="related.length" class="related-grid">
        <NuxtLink
          v-for="item in related"
          :key="item.id"
          :to="item.slug ? `/furniture-detail/${item.slug}` : '/furniture-collections'"
          class="portfolio-card group"
        >
          <div class="card-img overflow-hidden" style="height:380px;">
            <img
              :src="item.image"
              :alt="item.title"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div class="absolute inset-0 bg-black/0 group-hover:bg-black/[0.07] transition-colors duration-500" />
          </div>
          <div style="padding-top:14px;">
            <div style="border-top:1px solid rgba(17,17,17,0.08);margin-bottom:14px;" />
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <div>
                <p class="label-xs text-oretto-ink/32 mb-1.5">{{ item.category }}</p>
                <h4 style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:#111;letter-spacing:-0.02em;line-height:1.4;">{{ item.title }}</h4>
              </div>
              <span style="display:flex;align-items:center;gap:5px;font-family:'Instrument Sans',sans-serif;font-size:10px;text-transform:uppercase;letter-spacing:0.1em;color:rgba(17,17,17,0.35);white-space:nowrap;flex-shrink:0;">
                View
                <svg style="width:10px;height:10px;flex-shrink:0;" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
            </div>
          </div>
        </NuxtLink>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
const product = inject<any>('furnitureProduct', null)

const defaultRelated = [
  { id: 1, slug: '', image: '/Image9.webp', category: 'Accent Pieces', title: 'Maison Entry' },
  { id: 2, slug: '', image: '/Image5.webp', category: 'Lounge',        title: 'Warm Tones Suite' },
  { id: 3, slug: '', image: '/Image8.webp', category: 'Dining',        title: 'Round Dining Table — Walnut' },
]
const related = computed(() =>
  product?.related?.length ? product.related : defaultRelated
)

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
.related-grid { display: grid; grid-template-columns: 1fr; gap: 20px; }
@media (min-width: 640px) { .related-grid { grid-template-columns: repeat(3, 1fr); } }
.portfolio-card { display: block; text-decoration: none; cursor: pointer; }
.card-img { position: relative; }
.portfolio-card:hover span { color: #111; }
</style>
