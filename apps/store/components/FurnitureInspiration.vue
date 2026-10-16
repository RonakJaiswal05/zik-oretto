<template>
  <section ref="sectionEl" class="w-full h-[100svh] relative overflow-hidden">

    <!-- Parallax background -->
    <div
      class="absolute inset-x-0 will-change-transform"
      :style="{ top:'-10%', bottom:'-10%', height:'120%', transform:`translateY(${offset}px)` }"
    >
      <NuxtImg src="/Image10.webp" alt="Oretto inspiration" loading="lazy" class="w-full h-full object-cover" />
    </div>

    <!-- Gradient -->
    <div class="absolute inset-0" style="background:linear-gradient(to right, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.32) 50%, rgba(0,0,0,0.10) 100%);" />

    <!-- Content -->
    <div class="absolute inset-0 flex items-end md:items-center px-5 md:px-[27px] pb-14 md:pb-0">
      <div>
        <p
          class="label-xs text-white/50 mb-5"
          style="opacity:0;transform:translateY(12px);transition:opacity 0.7s ease 0.1s,transform 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s;"
          :style="inView ? { opacity:'1', transform:'translateY(0)' } : {}"
        >Inspiration</p>
        <h2
          v-rise
          class="text-white"
          style="font-size:clamp(28px,8.2vw,52px);line-height:1.1;letter-spacing:-0.04em;max-width:520px;"
        >
          <span style="font-family:'Instrument Sans',sans-serif;font-weight:400;display:block;">A space that</span>
          <span style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;display:block;">speaks for itself.</span>
        </h2>
        <p
          class="text-white/55 mt-5 mb-8"
          style="font-size:13px;line-height:1.75;letter-spacing:-0.01em;max-width:340px;font-family:'Instrument Sans',sans-serif;"
        >Every piece selected for how it changes a room — not fills it. This is the Oretto edit.</p>
        <a
          href="#"
          class="cta-pill border border-white/35 text-white hover:bg-white hover:text-oretto-dark transition-all duration-200"
          style="opacity:0;transform:translateY(12px);transition:opacity 0.7s ease 0.45s,transform 0.7s cubic-bezier(0.16,1,0.3,1) 0.45s;"
          :style="inView ? { opacity:'1', transform:'translateY(0)' } : {}"
        >
          View Lookbook
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" style="flex-shrink:0;">
            <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
      </div>
    </div>

    <!-- ── Hotspot pins ── -->
    <div
      v-for="(pin, i) in pins"
      :key="i"
      class="pin-wrapper absolute"
      :style="{ left: pin.x + '%', top: pin.y + '%' }"
      @mouseenter="onPinEnter(i)"
      @mouseleave="onPinLeave"
    >
      <!-- Pulse rings (centered on dot) -->
      <span class="pin-ring pin-ring--1 absolute rounded-full pointer-events-none"
            :style="{ animationDelay: (i * 0.55) + 's' }" />
      <span class="pin-ring pin-ring--2 absolute rounded-full pointer-events-none"
            :style="{ animationDelay: (i * 0.55 + 0.6) + 's' }" />

      <!-- Dot -->
      <button
        class="pin-dot relative rounded-full transition-all duration-300 cursor-pointer"
        :class="activePin === i ? 'pin-dot--active' : 'pin-dot--idle'"
      />

      <!-- Card -->
      <Transition name="card">
        <div
          v-if="activePin === i"
          class="pin-card absolute"
          :style="cardPosition(pin)"
          @mouseenter="onCardEnter"
          @mouseleave="onCardLeave"
        >
          <div class="card-inner">
            <div class="card-img">
              <NuxtImg :src="pin.image" :alt="pin.title" loading="lazy" class="w-full h-full object-cover" />
            </div>
            <div class="card-body">
              <p class="card-cat">{{ pin.category }}</p>
              <p class="card-name">{{ pin.title }}</p>
            </div>
          </div>
        </div>
      </Transition>
    </div>

    <!-- Dot indicators -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
      <span
        v-for="j in 3" :key="j"
        class="block rounded-full transition-all duration-300"
        :style="j === 1 ? 'width:20px;height:3px;background:rgba(255,255,255,0.8);' : 'width:6px;height:3px;background:rgba(255,255,255,0.3);'"
      />
    </div>

  </section>
</template>

<script setup lang="ts">
interface Pin {
  x: number
  y: number
  image: string
  category: string
  title: string
}

const sectionEl = ref<HTMLElement | null>(null)
const offset    = ref(0)
const inView    = ref(false)
const activePin = ref<number | null>(null)
let leaveTimer: ReturnType<typeof setTimeout> | null = null
let rafId: number

const pins: Pin[] = [
  { x: 38, y: 42, image: '/Image1.webp', category: 'Living',  title: 'Drum Pedestal Table' },
  { x: 58, y: 28, image: '/Image2.webp', category: 'Dining',  title: 'Arc Dining Chair'    },
  { x: 74, y: 55, image: '/Image3.webp', category: 'Bedroom', title: 'Slab Side Table'     },
]

function clearLeave() {
  if (leaveTimer) { clearTimeout(leaveTimer); leaveTimer = null }
}

function onPinEnter(i: number) {
  clearLeave()
  activePin.value = i
}

function onPinLeave() {
  leaveTimer = setTimeout(() => { activePin.value = null }, 320)
}

function onCardEnter() { clearLeave() }
function onCardLeave() {
  leaveTimer = setTimeout(() => { activePin.value = null }, 320)
}

function cardPosition(pin: Pin): Record<string, string> {
  const flipX = pin.x > 65
  const flipY = pin.y > 60
  return {
    [flipX ? 'right' : 'left']: '22px',
    [flipY ? 'bottom' : 'top']: '22px',
  }
}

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
    { threshold: 0.1 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(rafId)
  clearLeave()
})
</script>

<style scoped>
/* ── Pin wrapper — centred anchor point ── */
.pin-wrapper {
  width: 0;
  height: 0;
  transform: translate(0, 0);
  z-index: 30;
}

/* ── Pulse rings — both centred on the dot ── */
.pin-ring {
  width: 20px;
  height: 20px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) scale(1);
  border: 1px solid rgba(255, 255, 255, 0.6);
  background: transparent;
  animation: ringPulse 2.6s ease-out infinite;
}
.pin-ring--2 {
  animation-delay: 1.3s;
}
@keyframes ringPulse {
  0%   { transform: translate(-50%, -50%) scale(1);   opacity: 0.55; }
  80%  { transform: translate(-50%, -50%) scale(3.2); opacity: 0;    }
  100% { transform: translate(-50%, -50%) scale(3.2); opacity: 0;    }
}

/* ── Dot — centred on wrapper ── */
.pin-dot {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border: none;
  outline: none;
}
.pin-dot--idle {
  width: 10px;
  height: 10px;
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 0 0 2px rgba(255,255,255,0.3);
}
.pin-dot--active {
  width: 14px;
  height: 14px;
  background: #ffffff;
  box-shadow: 0 0 0 4px rgba(255,255,255,0.22);
}

/* ── Card ── */
.pin-card {
  width: 180px;
  z-index: 40;
}
.card-inner {
  background: #ffffff;
  border-radius: 1px;
  overflow: hidden;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.18), 0 1px 4px rgba(0,0,0,0.08);
}
.card-img {
  aspect-ratio: 3 / 4;
  overflow: hidden;
}
.card-body {
  padding: 10px 12px 12px;
  border-top: 1px solid #f0f0f0;
}
.card-cat {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 9px;
  color: #999;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  margin-bottom: 3px;
}
.card-name {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 12px;
  font-weight: 500;
  color: #1a1a1a;
  line-height: 1.3;
  letter-spacing: -0.01em;
}

/* ── Card transition ── */
.card-enter-active {
  transition: opacity 0.22s ease, transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
}
.card-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}
.card-enter-from,
.card-leave-to {
  opacity: 0;
  transform: translateY(8px) scale(0.97);
}

/* mobile-type */
@media (max-width: 767px) {
  .card-cat { font-size: 11px; }
}
</style>
