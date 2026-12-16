<template>
  <section ref="sectionEl">

    <!-- ── White header ── -->
    <div
      class="px-5 md:px-[60px]"
      style="padding-top:calc(var(--nav-h) + 48px);padding-bottom:40px;opacity:0;transform:translateY(14px);transition:opacity 0.8s ease 0.05s,transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.05s;"
      :style="visible ? { opacity:'1', transform:'translateY(0)' } : {}"
    >
      <p class="label-xs text-oretto-ink/35 mb-5">{ {{ experience.category }} }</p>
      <h1 style="font-weight:400;letter-spacing:-0.045em;line-height:1.08;color:#111;font-size:clamp(38px,5vw,68px);">
        <span style="font-family:'Instrument Sans',sans-serif;display:block;">{{ experience.title }}</span>
        <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;display:block;">{{ experience.subtitle }}</em>
      </h1>
    </div>

    <!-- ── Full scene: the image at the admin's 16:9 framing, never taller than the screen ── -->
    <div
      class="exp-stage relative w-full overflow-hidden bg-oretto-dark"
      style="opacity:0;transition:opacity 0.9s ease 0.2s;"
      :style="visible ? { opacity:'1' } : {}"
    >
      <!-- Cover box: the image's own aspect, scaled to cover the stage like object-cover -->
      <div class="cover-box" :style="{ '--ar': imageRatio }">
        <img
          ref="imgEl"
          :src="experience.image"
          :alt="experience.title"
          fetchpriority="high"
          class="absolute inset-0 w-full h-full"
          @load="readRatio"
        />

        <!-- Frame: the centred 16:9 crop the admin editor shows, where hotspots were placed -->
        <div class="frame">
          <div
            v-for="(spot, i) in experience.hotspots"
            :key="i"
            class="hotspot-anchor"
            :style="{ left: spot.x, top: spot.y }"
            @mouseenter="activeSpot = i"
            @mouseleave="activeSpot = null"
          >
            <component
              :is="productHref(spot) ? NuxtLink : 'button'"
              :to="productHref(spot) || undefined"
              :type="productHref(spot) ? undefined : 'button'"
              class="hotspot-btn"
              :class="{ active: activeSpot === i }"
              :aria-label="productHref(spot) ? `View ${spot.product?.name}` : `Enquire about ${spot.product?.name || 'this piece'}`"
              @focus="activeSpot = i"
              @blur="activeSpot = null"
              @click="!productHref(spot) && open(spot.product?.name || 'Experience')"
            >
              <span class="pulse" />
              <span class="dot" />
            </component>

            <!-- Floating product card (hover and keyboard focus; touch goes straight to the product) -->
            <Transition name="card">
              <div
                v-if="activeSpot === i && spot.product?.name"
                class="hotspot-card"
                :class="[parseFloat(spot.x) > 58 ? 'card-left' : 'card-right', cardRow(spot)]"
              >
                <div v-if="spot.product?.image" class="card-img-wrap">
                  <img :src="spot.product.image" :alt="spot.product.name" loading="lazy" class="w-full h-full object-cover" />
                </div>
                <div class="card-body">
                  <p class="card-name">{{ spot.product.name }}</p>
                  <NuxtLink v-if="productHref(spot)" :to="productHref(spot)" class="card-enquire" tabindex="-1">View piece<svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true" style="display:inline-block;vertical-align:-1px;margin-left:4px;"><path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></NuxtLink>
                  <button v-else type="button" class="card-enquire" tabindex="-1" @click="open(spot.product.name)">Enquire about this piece<svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true" style="display:inline-block;vertical-align:-1px;margin-left:4px;"><path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
                </div>
              </div>
            </Transition>
          </div>
        </div>
      </div>

      <!-- Bottom gradient for label legibility -->
      <div class="absolute inset-x-0 bottom-0" style="height:160px;background:linear-gradient(to top,rgba(0,0,0,0.55) 0%,transparent 100%);pointer-events:none;" />

      <!-- ── Project Tour label (bottom-left) ── -->
      <div class="absolute bottom-5 left-5 md:left-[60px] flex items-center gap-2" style="pointer-events:none;">
        <span style="font-family:'Instrument Sans',sans-serif;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:rgba(255,255,255,0.62);">
          ↗ Project Tour
        </span>
      </div>

      <!-- ── 3D View button (bottom-right) ── -->
      <div class="absolute bottom-5 right-5 md:right-[60px]">
        <button class="btn-3d" aria-label="3D View (coming soon)">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style="flex-shrink:0;">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          3D View
        </button>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { NuxtLink } from '#components'
import type { Experience, Hotspot } from '~/composables/useExperienceData'

defineProps<{ experience: Experience }>()

const { open }   = useConsultationModal()
const sectionEl  = ref<HTMLElement | null>(null)
const imgEl      = ref<HTMLImageElement | null>(null)
const visible    = ref(false)
const activeSpot = ref<number | null>(null)
const imageRatio = ref(16 / 9)

function readRatio() {
  const img = imgEl.value
  if (img?.naturalWidth && img.naturalHeight) imageRatio.value = img.naturalWidth / img.naturalHeight
}

/** A hotspot linked to a product in the admin opens that product's page */
function productHref(spot: Hotspot) {
  const slug = spot.product?.slug
  if (!slug) return ''
  return spot.productType === 'clothing' ? `/clothing-detail/${slug}` : `/furniture-detail/${slug}`
}

/** Keep the card on screen near the top and bottom edges */
function cardRow(spot: Hotspot) {
  const y = parseFloat(spot.y)
  return y < 35 ? 'card-below' : y > 65 ? 'card-above' : ''
}

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.04 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
  setTimeout(() => { visible.value = true }, 600)
  if (imgEl.value?.complete) readRatio()
})
</script>

<style scoped>
/* ── Stage: the whole scene, at the admin's 16:9 framing ── */
.exp-stage {
  aspect-ratio: 16 / 9;
  max-height: 100svh;
  container-type: size;
}
.cover-box {
  position: absolute;
  left: 50%; top: 50%;
  width:  max(100cqw, calc(100cqh * var(--ar)));
  height: max(100cqh, calc(100cqw / var(--ar)));
  transform: translate(-50%, -50%);
  container-type: size;
}
.frame {
  position: absolute;
  left: 50%; top: 50%;
  width:  min(100cqw, calc(100cqh * 16 / 9));
  height: min(100cqh, calc(100cqw * 9 / 16));
  transform: translate(-50%, -50%);
}

/* ── Hotspot ── */
.hotspot-anchor {
  position: absolute;
  transform: translate(-50%, -50%);
}

.hotspot-btn {
  position: relative;
  width: 28px;
  height: 28px;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.dot {
  position: absolute;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 0 2px rgba(255,255,255,0.4);
  transition: transform 0.2s;
}

.hotspot-btn:hover .dot,
.hotspot-btn.active .dot {
  transform: scale(1.25);
  background: #fff;
}

.pulse {
  position: absolute;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: rgba(255,255,255,0.25);
  animation: pulse 2s ease-out infinite;
}

.hotspot-btn.active .pulse {
  animation: none;
  background: rgba(255,255,255,0.15);
}

@keyframes pulse {
  0%   { transform: scale(0.6); opacity: 0.8; }
  70%  { transform: scale(1.4); opacity: 0;   }
  100% { transform: scale(1.4); opacity: 0;   }
}

/* ── Floating card ── */
.hotspot-card {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 260px;
  background: #fff;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 16px 48px rgba(0,0,0,0.26);
  z-index: 10;
}

.card-right { left: 26px; }
.card-left  { right: 26px; }
.card-below { top: -14px; transform: none; }
.card-above { top: auto; bottom: -14px; transform: none; }

.card-close {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: none;
  background: rgba(255,255,255,0.9);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
}

.card-img-wrap {
  width: 100%;
  height: 180px;
  overflow: hidden;
}

.card-body {
  padding: 14px 16px 18px;
}

.card-name {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 14px;
  color: #111;
  letter-spacing: -0.02em;
  margin-bottom: 12px;
  font-weight: 400;
}

.card-enquire {
  display: inline-block;
  font-family: 'Instrument Sans', sans-serif;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #111;
  text-decoration: none;
  border-bottom: 1px solid rgba(17,17,17,0.25);
  padding-bottom: 2px;
  transition: border-color 0.2s, color 0.2s;
}
.card-enquire:hover {
  border-color: #111;
}

/* Card entrance transition */
.card-enter-active { transition: opacity 0.22s ease, transform 0.28s cubic-bezier(0.16,1,0.3,1); }
.card-leave-active { transition: opacity 0.18s ease, transform 0.2s ease; }
.card-enter-from  { opacity: 0; transform: translateY(calc(-50% + 8px)); }
.card-leave-to    { opacity: 0; transform: translateY(calc(-50% + 6px)); }
.card-below.card-enter-from, .card-above.card-enter-from { transform: translateY(8px); }
.card-below.card-leave-to,   .card-above.card-leave-to   { transform: translateY(6px); }

.hotspot-btn:focus-visible { outline: 1px solid #fff; outline-offset: 2px; border-radius: 50%; }
button.card-enquire { background: none; border-top: 0; border-left: 0; border-right: 0; cursor: pointer; padding-left: 0; padding-right: 0; }

/* Phones: a bigger tap target, and no hover card; a tap opens the product */
@media (hover: none) {
  .hotspot-btn { width: 40px; height: 40px; }
  .hotspot-card { display: none; }
}

/* ── 3D View button ── */
.btn-3d {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 9px 18px;
  border-radius: 100px;
  border: 1px solid rgba(255,255,255,0.5);
  background: rgba(255,255,255,0.12);
  backdrop-filter: blur(8px);
  color: #fff;
  font-family: 'Instrument Sans', sans-serif;
  font-size: 12px;
  letter-spacing: 0.04em;
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s;
}
.btn-3d:hover {
  background: rgba(255,255,255,0.22);
  border-color: rgba(255,255,255,0.75);
}

/* mobile-type */
@media (max-width: 767px) {
  .card-enquire { font-size: 12px; }
}
</style>
