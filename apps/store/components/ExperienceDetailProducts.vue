<template>
  <section ref="sectionEl" class="w-full bg-white pt-14 pb-16 md:pt-20 md:pb-[88px]">

    <!-- Heading -->
    <div
      class="px-5 md:px-[60px]"
      style="margin-bottom:36px;opacity:0;transform:translateY(12px);transition:opacity 0.8s ease 0.05s,transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.05s;"
      :style="visible ? { opacity:'1', transform:'translateY(0)' } : {}"
    >
      <h2 style="font-family:'Instrument Sans',sans-serif;font-weight:400;font-size:clamp(24px,2.8vw,38px);letter-spacing:-0.04em;color:#111;">
        Experience <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;">More</em>
      </h2>
    </div>

    <!-- Horizontal scroll track -->
    <div
      class="scroll-track-wrap"
      style="opacity:0;transition:opacity 0.8s ease 0.18s;"
      :style="visible ? { opacity:'1' } : {}"
    >
      <div class="scroll-track" ref="trackEl">
        <a
          v-for="exp in others"
          :key="exp.slug"
          :href="`/experience/${exp.slug}`"
          class="exp-card group"
        >
          <!-- Image -->
          <div class="exp-img-wrap">
            <img
              :src="exp.image"
              :alt="exp.title"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div class="absolute inset-0 bg-black/0 group-hover:bg-black/[0.07] transition-colors duration-500" />
          </div>

          <!-- Meta row below image -->
          <div style="border-top:1px solid rgba(17,17,17,0.08);margin-top:14px;padding-top:12px;display:flex;align-items:flex-start;justify-content:space-between;gap:12px;">
            <div>
              <p style="font-family:'Instrument Sans',sans-serif;font-size:10px;text-transform:uppercase;letter-spacing:0.12em;color:rgba(17,17,17,0.32);margin-bottom:5px;">{{ exp.category }}</p>
              <h3 style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:#111;letter-spacing:-0.02em;line-height:1.35;">{{ exp.title }}</h3>
            </div>
            <span class="view-link">
              View
              <svg style="width:10px;height:10px;flex-shrink:0;" viewBox="0 0 12 12" fill="none">
                <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </span>
          </div>
        </a>
      </div>
    </div>

  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ currentSlug: string }>()

const { data: allExperiences } = await useAsyncData<any[]>('experiences-list', () => $fetch('/api/experiences'))
const others = computed(() => (allExperiences.value ?? []).filter((e: any) => e.slug !== props.currentSlug))

const sectionEl = ref<HTMLElement | null>(null)
const trackEl   = ref<HTMLElement | null>(null)
const visible   = ref(false)

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.04 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
})
</script>

<style scoped>
.scroll-track-wrap {
  overflow-x: auto;
  overflow-y: visible;
  scrollbar-width: none;
  -ms-overflow-style: none;
  cursor: grab;
}
.scroll-track-wrap::-webkit-scrollbar { display: none; }

.scroll-track {
  display: flex;
  gap: 20px;
  padding: 0 60px 4px;
  width: max-content;
}

.exp-card {
  flex: 0 0 420px;
  display: block;
  text-decoration: none;
}

.exp-img-wrap {
  position: relative;
  width: 100%;
  height: 300px;
  overflow: hidden;
  border-radius: 3px;
}

.view-link {
  display: flex;
  align-items: center;
  gap: 5px;
  font-family: 'Instrument Sans', sans-serif;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: rgba(17,17,17,0.32);
  white-space: nowrap;
  flex-shrink: 0;
  transition: color 0.2s;
}

.exp-card:hover .view-link {
  color: #111;
}

@media (max-width: 767px) {
  .scroll-track {
    padding: 0 20px 4px;
  }
  .exp-card {
    flex: 0 0 300px;
  }
  .exp-img-wrap {
    height: 220px;
  }
}

/* mobile-type */
@media (max-width: 767px) {
  .view-link { font-size: 11px; }
}
</style>
