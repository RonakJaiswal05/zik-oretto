<template>
  <!-- 600vh: first 300vh = image zoom, next 300vh = 4 content slides -->
  <div ref="wrapperEl" style="height:600vh;position:relative;">

    <section
      style="position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;background:#fff;"
      class="relative"
    >

      <!-- Background image (zoom animation) -->
      <div class="absolute inset-0 flex items-center justify-center" style="pointer-events:none;z-index:0;">
        <div
          style="will-change:transform;transform-origin:center center;"
          :style="{ transform: `scale(${imgScale})`, opacity: imgOpacity }"
        >
          <img
            src="https://f005.backblazeb2.com/file/oretto-media/uploads/2026/08/4660b7ca0c0a-furniture-tagline.webp" alt="Oretto"
            :style="{ width: imgW + 'px', height: imgH + 'px', objectFit:'cover', display:'block' }"
          />
        </div>
      </div>

      <!-- "One language. / Across every space." — visible during zoom only -->
      <div ref="leftEl" class="absolute whitespace-nowrap select-none pointer-events-none z-10"
           style="left:50%;top:50%;will-change:transform;"
           :style="{ transform: leftTransform, opacity: textOpacity }">
        <span style="font-family:'Instrument Sans',sans-serif;font-weight:400;color:#111;letter-spacing:-0.04em;line-height:1.2;"
              :style="{ fontSize: fs + 'px' }">One language.</span>
      </div>
      <div ref="rightEl" class="absolute whitespace-nowrap select-none pointer-events-none z-10"
           style="left:50%;top:50%;will-change:transform;"
           :style="{ transform: rightTransform, opacity: textOpacity }">
        <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;color:#111;letter-spacing:-0.04em;line-height:1.2;"
            :style="{ fontSize: fs + 'px' }">Across every space.</em>
      </div>

      <!-- ── Slides overlay ── -->
      <div class="absolute inset-0 z-20 pointer-events-none"
           style="will-change:transform;"
           :style="{ opacity: slidesOpacity }">

        <!-- Gradient -->
        <div class="absolute inset-0 ss-grad" />

        <!-- LEFT — static heading, always visible, vertically centred -->
        <div class="ss-left">
          <h2 style="font-weight:400;letter-spacing:-0.04em;line-height:1.05;color:#fff;font-size:clamp(28px,8.2vw,52px);">
            <span style="display:block;font-family:'Instrument Sans',sans-serif;">Not furniture.</span>
            <em style="display:block;font-family:'Playfair Display',serif;font-style:italic;">A way of thinking.</em>
          </h2>
        </div>

        <!-- RIGHT — full-height line + fixed circle + centred content -->
        <!-- Positioned at ~55% from left so it sits in the visual centre of the screen -->
        <div class="ss-right">

          <!-- Full-height vertical line -->
          <div class="relative flex-shrink-0 ss-line" style="width:1px;background:rgba(255,255,255,0.3);">


            <!-- Fixed-position circle slot at 50% — circles roll UP through this point -->
            <div style="position:absolute;top:50%;transform:translateY(-50%);left:-6px;width:13px;height:13px;">
              <div
                v-for="(_,i) in slides" :key="'circ'+i"
                class="absolute inset-0 rounded-full"
                style="background:#C8956A;"
                :style="getCircleStyle(i)"
              />
            </div>

          </div>

          <!-- Content text — always at vertical centre, slides roll up on change -->
          <div class="ss-content">
            <div style="position:absolute;top:50%;transform:translateY(-50%);width:100%;">
              <div style="position:relative;min-height:120px;">
                <div
                  v-for="(slide, i) in slides"
                  :key="'ct'+i"
                  class="absolute top-0 left-0 w-full"
                  :style="getSlideStyle(i)"
                >
                  <!-- Content heading — Playfair italic like heading style -->
                  <p style="font-family:'Instrument Sans',sans-serif;font-weight:400;color:#fff;letter-spacing:-0.02em;line-height:1.25;margin-bottom:12px;font-size:clamp(19px,1.5vw,24px);">
                    {{ slide.content }}
                  </p>
                  <!-- Body — Instrument Sans small -->
                  <p style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:rgba(255,255,255,0.52);letter-spacing:-0.01em;line-height:1.8;white-space:pre-line;">
                    {{ slide.body }}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

    </section>
  </div>
</template>

<script setup lang="ts">
const wrapperEl = ref<HTMLElement | null>(null)
const leftEl    = ref<HTMLElement | null>(null)
const rightEl   = ref<HTMLElement | null>(null)

const isMobile       = ref(false)
const leftY          = ref(0)
const rightY         = ref(0)
const leftX          = ref(0)
const rightX         = ref(0)
const imgScale       = ref(0)
const imgOpacity     = ref(0)
const textOpacity    = ref(1)
const fs             = ref(52)
const imgW           = ref(320)
const imgH           = ref(200)
const slidesOpacity  = ref(0)
const slideOverallP  = ref(0)  // continuous 0→4 across all slides

const leftTransform  = computed(() => isMobile.value
  ? `translate(-50%, calc(-50% + ${leftY.value}px))`
  : `translate(${leftX.value}px,-50%)`)
const rightTransform = computed(() => isMobile.value
  ? `translate(-50%, calc(-50% + ${rightY.value}px))`
  : `translate(${rightX.value}px,-50%)`)

let leftW = 0
const INIT_GAP = 6
const IMG_PAD  = 24

const slides = [
  {
    content: 'We design for the space before the object.',
    body:    'Light, proportion, silence, movement.\nWe understand the room before we place anything in it.',
  },
  {
    content: 'Every piece begins with a room, not a showroom.',
    body:    'We listen to how spaces breathe\nbefore we fill them.',
  },
  {
    content: 'We choose materials that age with intention.',
    body:    'Wood, stone, linen —\nnothing placed without purpose.',
  },
  {
    content: 'Each piece considered for your specific context.',
    body:    'Not a collection.\nA conversation.',
  },
]

function smoothstep(t: number) { return t * t * (3 - 2 * t) }

function getProgress(): number {
  if (!wrapperEl.value) return 0
  const rect = wrapperEl.value.getBoundingClientRect()
  const fullScrollable = wrapperEl.value.offsetHeight - window.innerHeight
  // Reserve last viewport-height for the curtain transition after slides complete
  const animScrollable = fullScrollable - window.innerHeight
  return animScrollable > 0 ? Math.max(0, Math.min(1, -rect.top / animScrollable)) : 0
}

// Slide text: holds visible 65% of window, cross-fades last 35%
function getSlideStyle(i: number): Record<string, string> {
  const delta = slideOverallP.value - i
  const HOLD = 0.65, FADE = 0.35

  if (delta > 1.05 || delta < -(FADE + 0.05)) {
    return { opacity: '0', transform: `translateY(${delta > 0 ? -56 : 56}px)`, pointerEvents: 'none' }
  }

  let opacity: number, y: number
  if (delta >= 0 && delta <= HOLD) {
    opacity = 1; y = 0
  } else if (delta > HOLD) {
    const t = (delta - HOLD) / FADE
    opacity = Math.max(0, 1 - t)
    y = -t * 56
  } else {
    const t = Math.max(0, 1 + delta / FADE)
    opacity = t
    y = (1 - t) * 56
  }

  return {
    opacity:       String(+opacity.toFixed(3)),
    transform:     `translateY(${y.toFixed(1)}px)`,
    pointerEvents: 'none',
  }
}

// Circle rolls UP through the fixed centre slot (small travel distance)
function getCircleStyle(i: number): Record<string, string> {
  const delta = slideOverallP.value - i
  const HOLD = 0.65, FADE = 0.35

  if (delta > 1.05 || delta < -(FADE + 0.05)) {
    return { opacity: '0', transform: `translateY(${delta > 0 ? -16 : 16}px)` }
  }

  let opacity: number, y: number
  if (delta >= 0 && delta <= HOLD) {
    opacity = 1; y = 0
  } else if (delta > HOLD) {
    const t = (delta - HOLD) / FADE
    opacity = Math.max(0, 1 - t)
    y = -t * 16
  } else {
    const t = Math.max(0, 1 + delta / FADE)
    opacity = t
    y = (1 - t) * 16
  }

  return {
    opacity:   String(+opacity.toFixed(3)),
    transform: `translateY(${y.toFixed(1)}px)`,
  }
}

function update() {
  const p  = getProgress()
  const vw = window.innerWidth
  const vh = window.innerHeight

  imgW.value = vw
  imgH.value = vh

  // ── Zoom phase (p: 0 → 0.5) ──
  const p_zoom = Math.min(1, p / 0.5)
  const scale  = smoothstep(smoothstep(p_zoom))
  imgScale.value   = scale
  imgOpacity.value = smoothstep(Math.min(1, p_zoom / 0.18))

  const halfW = (vw * scale) / 2
  const imgOp = imgOpacity.value
  const gap   = INIT_GAP + (halfW + IMG_PAD - INIT_GAP) * imgOp
  leftX.value  = -(gap + leftW)
  rightX.value =  gap

  // Phones: split the two lines vertically (above / below the growing image) instead of left / right
  isMobile.value = vw < 768
  if (isMobile.value) {
    const halfH = (vh * scale) / 2
    const gapY  = 6 + Math.max(0, halfH + 28 - 6) * imgOp
    const lineH = fs.value * 0.62
    leftY.value  = -(gapY + lineH)
    rightY.value =  gapY + lineH
  }

  textOpacity.value = Math.max(0, 1 - Math.max(0, (p_zoom - 0.62) / 0.22))

  // ── Slides phase (p: 0.5 → 1.0) ──
  const p_slides = Math.max(0, Math.min(1, (p - 0.5) / 0.5))

  slidesOpacity.value = smoothstep(Math.min(1, Math.max(0, (p - 0.47) / 0.07)))

  // Cap at last slide's hold zone so the final pointer and text never fade
  slideOverallP.value = Math.min(p_slides * 4, slides.length - 1 + 0.32)
}

function calcFs(vw: number) {
  return vw < 768
    ? Math.round(Math.min(44, Math.max(30, vw * 0.095)))
    : Math.round(Math.min(56, Math.max(28, vw * 0.038)))
}
function onResize() {
  fs.value = calcFs(window.innerWidth)
  nextTick(() => { leftW = leftEl.value?.offsetWidth ?? leftW; update() })
}

let raf = 0
function onScroll() { cancelAnimationFrame(raf); raf = requestAnimationFrame(update) }

onMounted(() => {
  nextTick(() => {
    const vw = window.innerWidth
    fs.value = calcFs(vw)
    nextTick(() => {
      leftW = leftEl.value?.offsetWidth ?? 240
      update()
    })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
  })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onResize)
  cancelAnimationFrame(raf)
})
</script>
