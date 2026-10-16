<template>

  <section class="hero" ref="sectionEl" :class="{ 'is-visible': visible }">

    <!-- Statement -->
    <div class="hero-statement" ref="statementEl">
      <h1 class="statement-text" :style="statementStyle">
        We were never here to convince you.<br>
        <em>You already knew.</em>
      </h1>
    </div>

    <!-- Wordmark row: SVG background + portrait on top -->
    <div class="hero-wordmark-wrap">
      <div
        class="hero-portrait"
        :style="{ transform: `translateX(-50%) translateY(calc(-50% + ${portraitY}px))` }"
      >
        <NuxtImg src="https://f005.backblazeb2.com/file/oretto-media/uploads/2026/08/88b165eb038c-about-hero.webp" alt="Oretto portrait" loading="eager" sizes="sm:50vw md:30vw" width="500" height="700" />
      </div>
      <img src="/Orettobottom.svg" class="hero-svg" alt="Oretto" />
    </div>

    <!-- Body copy -->
    <div class="hero-body">

      <!-- Scroll-driven word fill reveal -->
      <p class="body-lead" ref="bodyEl">
        <template v-for="(word, i) in leadWords" :key="i">
          <span
            class="word"
            :class="{ 'word--lit': i < revealedCount }"
          >{{ word }}</span>{{ i < leadWords.length - 1 ? ' ' : '' }}
        </template>
      </p>

      <p class="body-sub">
        We believe design is not about adding, but refining. Every detail is considered, every element questioned. What remains is not decoration, but precision, a quiet confidence that does not seek attention, yet defines the space completely.
      </p>
    </div>

  </section>

</template>

<script setup lang="ts">
const preloaderDone = useState('preloaderDone', () => false)
const visible       = ref(false)
const portraitY     = ref(0)
const scrollExit    = ref(0)
const bodyScrollP   = ref(0)
const sectionEl     = ref<HTMLElement | null>(null)
const statementEl   = ref<HTMLElement | null>(null)
const bodyEl        = ref<HTMLElement | null>(null)

const leadText  = `We don't create for everyone. We create for those who already know. Every space we shape reflects a distinct point of view, not driven by scale or style, but by clarity.`
const leadWords = leadText.split(' ')

// How many words are "lit" based on scroll position
const revealedCount = computed(() =>
  Math.round(bodyScrollP.value * (leadWords.length + 4))
)

// Statement scroll-exit: 1:1 finger tracking
const statementStyle = computed(() => {
  if (scrollExit.value <= 0) return {}
  const p = scrollExit.value
  return {
    opacity:    String(1 - p),
    filter:     `blur(${p * 18}px)`,
    transform:  `scale(${1 + p * 0.05})`,
    transition: 'none',
  }
})

function onScroll() {
  // Portrait parallax
  if (sectionEl.value) {
    const r = sectionEl.value.getBoundingClientRect()
    portraitY.value = r.top * -0.08
  }
  // Statement scroll-exit
  if (statementEl.value) {
    const r  = statementEl.value.getBoundingClientRect()
    const vh = window.innerHeight
    scrollExit.value = Math.min(1, Math.max(0, -r.top / (vh * 0.38)))
  }
  // Word reveal: starts only when the paragraph itself enters the viewport
  if (bodyEl.value) {
    const r  = bodyEl.value.getBoundingClientRect()
    const vh = window.innerHeight
    // r.top < vh means the paragraph top has entered the viewport
    if (r.top >= vh) {
      bodyScrollP.value = 0
    } else {
      // progress 0→1 as paragraph scrolls from viewport bottom to 60% up
      bodyScrollP.value = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.6)))
    }
  }
}

function triggerIn() {
  setTimeout(() => { visible.value = true }, 80)
}

onMounted(() => {
  if (preloaderDone.value) {
    triggerIn()
  } else {
    const stop = watch(preloaderDone, (done) => {
      if (done) { triggerIn(); stop() }
    })
  }
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<style scoped>
/* ── Wrapper ── */
.hero {
  width: 100%;
  background: #f4ece5;
  padding-bottom: clamp(60px, 8vw, 120px);
}

/* ── Statement ── */
.hero-statement {
  height: 82vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 clamp(24px, 6vw, 80px);
}

.statement-text {
  font-family: 'Instrument Sans', sans-serif;
  font-weight: 400;
  font-size: clamp(32px, 5.8vw, 88px);
  letter-spacing: -0.04em;
  line-height: 1.14;
  color: #111;
  text-align: center;
  opacity: 0;
  filter: blur(18px);
  transform: scale(1.02);
  transition:
    opacity   1.3s cubic-bezier(0.16, 1, 0.3, 1) 0.1s,
    filter    1.3s cubic-bezier(0.16, 1, 0.3, 1) 0.1s,
    transform 1.4s cubic-bezier(0.16, 1, 0.3, 1) 0.1s;
}

.statement-text em {
  font-family: 'Playfair Display', serif;
  font-style: italic;
  font-weight: 400;
}

.hero.is-visible .statement-text {
  opacity: 1;
  filter: blur(0px);
  transform: scale(1);
}

/* ── Wordmark + Portrait ── */
.hero-wordmark-wrap {
  position: relative;
  padding: 0;
  overflow: visible;
}

.hero-portrait {
  position: absolute;
  top: 50%;
  left: 50%;
  width: clamp(320px, 42vw, 620px);
  height: clamp(420px, 54vw, 780px);
  border-radius: 3px;
  overflow: visible;
  z-index: 2;
  will-change: transform;
}

.hero-portrait img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
  display: block;
}

.hero-svg {
  display: block;
  width: 100%;
  height: auto;
  position: relative;
  z-index: 1;
  padding: 0 clamp(12px, 3vw, 50px);
}

/* ── Body copy ── */
.hero-body {
  max-width: 960px;
  margin: 0 auto;
  padding: clamp(220px, 32vw, 480px) clamp(24px, 5vw, 60px) 0;
  text-align: center;
}

/* Word fill reveal */
.word {
  display: inline;
  color: rgba(17, 17, 17, 0.18);
  filter: blur(3px);
  transition:
    color  0.45s cubic-bezier(0.16, 1, 0.3, 1),
    filter 0.45s cubic-bezier(0.16, 1, 0.3, 1);
}

.word--lit {
  color: #111;
  filter: blur(0px);
}

.body-lead {
  font-family: 'Instrument Sans', sans-serif;
  font-weight: 400;
  font-size: clamp(28px, 8.6vw, 50px);
  letter-spacing: -0.06em;
  line-height: 1.05;
  color: #111;
  margin: 0 0 20px;
}

.body-sub {
  font-family: 'Instrument Sans', sans-serif;
  font-weight: 400;
  font-size: clamp(18px, 5.2vw, 28px);
  line-height: 1.25;
  letter-spacing: -0.07em;
  color: #555;
  margin: 0;
}

@media (max-width: 767px) {
  .body-lead { letter-spacing: -0.045em; line-height: 1.12; }
  .body-sub  { letter-spacing: -0.03em; line-height: 1.4; font-size: clamp(16px, 4.6vw, 22px); }
  .word      { filter: none; transition: color 0.35s ease; }
  .statement-text { filter: none; }
  .hero-statement { height: 72svh; }
}
</style>
