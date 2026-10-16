<template>
  <section ref="sectionEl" class="w-full bg-white">

    <!-- ── Header ── -->
    <div
      class="px-5 md:px-[60px] pt-20 md:pt-28 pb-10 md:pb-14"
      style="opacity:0;transform:translateY(14px);transition:opacity 0.8s ease 0.05s,transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.05s;"
      :style="visible ? { opacity:'1', transform:'translateY(0)' } : {}"
    >
      <p class="label-xs text-oretto-ink/35 mb-5">{ Collection }</p>
      <h1 style="font-weight:400;letter-spacing:-0.045em;line-height:1.06;color:#111;font-size:clamp(38px,4.5vw,62px);margin-bottom:18px;">
        <span style="font-family:'Instrument Sans',sans-serif;">Every piece we </span>
        <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;">make,</em>
        <br/>
        <span style="font-family:'Instrument Sans',sans-serif;">tells a </span>
        <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;">story.</em>
      </h1>
      <p style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:rgba(17,17,17,0.42);letter-spacing:-0.01em;line-height:1.75;max-width:440px;">
        Clothing designed with restraint — shaped for the way you actually move through the world.
      </p>
    </div>

    <!-- Divider -->
    <div class="mx-5 md:mx-[60px]" style="border-top:1px solid rgba(17,17,17,0.08);" />

    <!-- ── Card Grid ── -->
    <div
      class="grid-wrapper"
      style="opacity:0;transform:translateY(18px);transition:opacity 0.9s ease 0.22s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.22s;"
      :style="visible ? { opacity:'1', transform:'translateY(0)' } : {}"
    >
      <a
        v-for="item in items"
        :key="item.id"
        href="#"
        class="clothing-card group"
      >
        <!-- Portrait image -->
        <div class="card-img-wrap">
          <img
            :src="item.image"
            :alt="item.name"
            class="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div class="absolute inset-0 bg-black/0 group-hover:bg-black/[0.06] transition-colors duration-500" />
          <!-- Quick view on hover -->
          <div class="quick-view-wrap">
            <span class="quick-view-pill">Quick View</span>
          </div>
        </div>

        <!-- Meta -->
        <div class="card-meta">
          <div class="card-divider" />
          <div class="flex items-center justify-between pt-3">
            <div>
              <p class="label-xs text-oretto-ink/32 mb-1.5">{{ item.category }}</p>
              <h3 class="card-title">{{ item.name }}</h3>
            </div>
            <span class="view-link">
              View
              <svg style="width:10px;height:10px;flex-shrink:0;" viewBox="0 0 12 12" fill="none">
                <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </span>
          </div>
        </div>
      </a>
    </div>

  </section>
</template>

<script setup lang="ts">
const sectionEl = ref<HTMLElement | null>(null)
const visible   = ref(false)

const items = [
  { id: 1, image: '/Image1.webp',          category: 'Tops',        name: 'Tomboy Tee'          },
  { id: 2, image: '/Image2.webp',          category: 'Knits',       name: 'Kobiwa Stripe Set'   },
  { id: 3, image: '/Image3.webp',          category: 'Outerwear',   name: 'Minimal Drape Coat'  },
  { id: 4, image: '/Image8.webp',          category: 'Jackets',     name: 'Linen Drape Jacket'  },
  { id: 5, image: '/Pine bag taupe.webp',  category: 'Accessories', name: 'Pine Tote — Taupe'   },
  { id: 6, image: '/Image9.webp',          category: 'Bottoms',     name: 'Studio Wide Trouser' },
]

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.04 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
})
</script>

<style scoped>
.grid-wrapper {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  padding: 48px 60px 88px;
}

.clothing-card {
  display: block;
  text-decoration: none;
  cursor: pointer;
}

/* Portrait 3:4 image */
.card-img-wrap {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 4;
  overflow: hidden;
}

.quick-view-wrap {
  position: absolute;
  bottom: 20px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}
.clothing-card:hover .quick-view-wrap { opacity: 1; }

.quick-view-pill {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  background: #fff;
  color: #111;
  padding: 8px 18px;
  border-radius: 100px;
}

/* Meta row */
.card-meta { padding: 0 0 10px; }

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
.clothing-card:hover .view-link { color: #111; }

/* Mobile */
@media (max-width: 767px) {
  .grid-wrapper {
    grid-template-columns: repeat(2, 1fr);
    padding: 40px 20px 64px;
    gap: 14px;
  }
}

/* mobile-type */
@media (max-width: 767px) {
  .quick-view-pill { font-size: 11px; }
  .view-link { font-size: 11px; }
}
</style>
