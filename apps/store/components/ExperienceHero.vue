<template>
  <section ref="sectionEl" class="w-full bg-white">

    <!-- ── Header ── -->
    <div
      class="px-5 md:px-[60px] pt-20 md:pt-28 pb-10 md:pb-14"
      style="opacity:0;transform:translateY(14px);transition:opacity 0.8s ease 0.05s,transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.05s;"
      :style="visible ? { opacity:'1', transform:'translateY(0)' } : {}"
    >
      <p class="label-xs text-oretto-ink/35 mb-5">{ Experience }</p>
      <h1 style="font-weight:400;letter-spacing:-0.045em;line-height:1.06;color:#111;font-size:clamp(38px,4.5vw,62px);margin-bottom:18px;">
        <span style="font-family:'Instrument Sans',sans-serif;">{{ page?.headingMain ?? 'Design felt, ' }}</span>
        <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;">{{ page?.headingItalic ?? 'not just seen.' }}</em>
      </h1>
      <p style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:rgba(17,17,17,0.42);letter-spacing:-0.01em;line-height:1.75;max-width:440px;">
        {{ page?.description ?? 'Step inside the world of Oretto. Every space, session, and material is an invitation to feel what good design actually means.' }}
      </p>
    </div>

    <!-- Divider -->
    <div class="mx-5 md:mx-[60px]" style="border-top:1px solid rgba(17,17,17,0.08);" />

    <!-- ── Image Grid ── -->
    <div
      class="grid-wrapper"
      style="opacity:0;transform:translateY(18px);transition:opacity 0.9s ease 0.22s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.22s;"
      :style="visible ? { opacity:'1', transform:'translateY(0)' } : {}"
    >
      <NuxtLink
        v-for="item in items"
        :key="item.id"
        :to="`/experience/${item.slug}`"
        class="portfolio-card group"
      >
        <div class="card-img">
          <img
            :src="item.image"
            :alt="item.title"
            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div class="absolute inset-0 bg-black/0 group-hover:bg-black/[0.07] transition-colors duration-500" />
        </div>
        <div class="card-meta">
          <div class="card-divider" />
          <div class="flex items-center justify-between pt-3">
            <div>
              <p class="label-xs text-oretto-ink/32 mb-1.5">{{ item.category }}</p>
              <h3 class="card-title">{{ item.title }}</h3>
            </div>
            <span class="view-link">
              View
              <svg style="width:10px;height:10px;flex-shrink:0;" viewBox="0 0 12 12" fill="none">
                <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </span>
          </div>
        </div>
      </NuxtLink>
    </div>

  </section>
</template>

<script setup lang="ts">
const sectionEl = ref<HTMLElement | null>(null)
const visible   = ref(false)

interface PageData   { headingMain: string | null; headingItalic: string | null; description: string | null }
interface ExpItem    { id: number; slug: string; image: string; category: string; title: string }

const [{ data: page }, { data: list }] = await Promise.all([
  useAsyncData<PageData>('experience-page', () => $fetch('/api/pages/experience')),
  useAsyncData<ExpItem[]>('experiences-list', () => $fetch('/api/experiences')),
])

const items = computed(() => list.value ?? [])

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.04 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
})
</script>

<style scoped>
/* ── Grid wrapper ── */
.grid-wrapper {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  padding: 48px 60px 88px;
}

/* ── Card ── */
.portfolio-card {
  display: block;
  text-decoration: none;
  cursor: pointer;
}

.card-img {
  position: relative;
  overflow: hidden;
  width: 100%;
  /* Admin entries carry no height of their own; every card shares this one */
  height: 340px;
}

.card-meta {
  padding: 0 0 10px;
}

.card-divider {
  border-top: 1px solid rgba(17,17,17,0.08);
  margin-top: 14px;
}

.card-title {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 13px;
  color: #111;
  letter-spacing: -0.02em;
  line-height: 1.4;
}

.view-link {
  display: flex;
  align-items: center;
  gap: 5px;
  font-family: 'Instrument Sans', sans-serif;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: rgba(17,17,17,0.35);
  transition: color 0.2s;
  white-space: nowrap;
  flex-shrink: 0;
}

.portfolio-card:hover .view-link {
  color: #111;
}

/* ── Mobile ── */
@media (max-width: 767px) {
  .grid-wrapper {
    grid-template-columns: 1fr;
    padding: 40px 20px 64px;
    gap: 12px;
  }
  .card-img {
    height: 260px !important;
  }
}

/* mobile-type */
@media (max-width: 767px) {
  .view-link { font-size: 11px; }
}
</style>
