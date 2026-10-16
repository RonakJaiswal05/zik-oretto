<template>
  <section ref="sectionEl" class="about-learn">

    <!-- Top label + rule (padded) -->
    <div class="learn-inner learn-header" :class="{ 'learn-header--in': visible }">
      <span class="learn-label">Learn More About Us</span>
      <div class="learn-rule" />
    </div>

    <!-- Heading (padded) -->
    <h2 class="learn-inner learn-heading" :class="{ 'learn-heading--in': visible }">
      <span style="display:block;">it is about shaping presence, proportion,</span>
      <span style="display:block;">and permanence into something that</span>
      <span style="display:block;">simply feels right.</span>
    </h2>

    <!-- Three-column: image | text | image — full bleed -->
    <div class="learn-grid">

      <!-- Left image — full bleed left -->
      <div class="learn-img-wrap" ref="leftWrapEl">
        <img
          src="/use1.webp"
          alt="Oretto interior detail"
          class="learn-img"
          :style="{ transform: `translateY(${leftY}px)` }"
        />
      </div>

      <!-- Centre text (padded internally) -->
      <div class="learn-text" :class="{ 'learn-text--in': visible }">
        <p class="learn-p">
          We approach every space as a composition, not a collection. Each element is placed with intention, guided by balance, restraint, and clarity. The result is not something that asks to be noticed, but something that is immediately understood. Oretto is built on a way of seeing.
        </p>
        <p class="learn-p">
          One that values precision over excess, and meaning over noise. Every project evolves through this lens — measured, considered, and designed to endure beyond trends.
        </p>
      </div>

      <!-- Right image — full bleed right -->
      <div class="learn-img-wrap learn-img-wrap--right" ref="rightWrapEl">
        <img
          src="/Use2.webp"
          alt="Oretto design process"
          class="learn-img"
          :style="{ transform: `translateY(${rightY}px)` }"
        />
      </div>

    </div>

  </section>
</template>

<script setup lang="ts">
const sectionEl   = ref<HTMLElement | null>(null)
const leftWrapEl  = ref<HTMLElement | null>(null)
const rightWrapEl = ref<HTMLElement | null>(null)
const visible     = ref(false)
const leftY       = ref(0)
const rightY      = ref(0)

function parallaxFor(el: HTMLElement): number {
  const rect   = el.getBoundingClientRect()
  const centre = rect.top + rect.height / 2
  return (centre - window.innerHeight / 2) * 0.06
}

function onScroll() {
  if (leftWrapEl.value)  leftY.value  = parallaxFor(leftWrapEl.value)
  if (rightWrapEl.value) rightY.value = parallaxFor(rightWrapEl.value)
}

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.08 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.about-learn {
  width: 100%;
  background: #fff;
  padding-top: clamp(60px, 8vw, 110px);
  padding-bottom: clamp(60px, 8vw, 110px);
  overflow: hidden;
}

/* Padded inner wrapper for label + heading */
.learn-inner {
  padding-left: clamp(20px, 5vw, 80px);
  padding-right: clamp(20px, 5vw, 80px);
}

/* ── Header ── */
.learn-header {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: clamp(36px, 5vw, 64px);
  opacity: 0;
  transform: translateY(10px);
  transition: opacity 0.8s ease, transform 0.8s cubic-bezier(0.16,1,0.3,1);
}
.learn-header--in { opacity: 1; transform: translateY(0); }

.learn-label {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 11px;
  font-weight: 400;
  letter-spacing: 0.06em;
  color: #111;
  white-space: nowrap;
}
.learn-rule {
  flex: 1;
  height: 1px;
  background: rgba(17,17,17,0.12);
}

/* ── Heading ── */
.learn-heading {
  font-family: 'Instrument Sans', sans-serif;
  font-weight: 400;
  font-size: clamp(28px, 8vw, 52px);
  line-height: 1.12;
  letter-spacing: -0.04em;
  color: #111;
  margin: 0 0 clamp(48px, 7vw, 90px);
  white-space: normal;
  opacity: 0;
  transform: translateY(16px);
  transition: opacity 0.9s ease 0.1s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s;
}
.learn-heading--in { opacity: 1; transform: translateY(0); }

/* ── Full-bleed grid ── */
.learn-grid {
  display: grid;
  grid-template-columns: 471px 1fr 338px;
  gap: 0;
  align-items: center;
}

/* ── Image containers — flush edges, fixed height, overflow hidden ── */
.learn-img-wrap {
  height: 581px;
  overflow: hidden;
  position: relative;
}
.learn-img-wrap--right {
  height: 417px;
}

.learn-img {
  width: 100%;
  height: 130%;
  object-fit: cover;
  object-position: center;
  display: block;
  will-change: transform;
  margin-top: -15%;
}

/* ── Centre text ── */
.learn-text {
  padding: clamp(20px, 3vw, 48px) clamp(24px, 3.5vw, 56px);
  opacity: 0;
  transform: translateY(14px);
  transition: opacity 0.9s ease 0.2s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.2s;
}
.learn-text--in { opacity: 1; transform: translateY(0); }

.learn-p {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 24px;
  font-weight: 400;
  line-height: 1.8;
  letter-spacing: -0.01em;
  color: #111;
  margin: 0 0 24px;
}
.learn-p:last-child { margin: 0; }

@media (max-width: 768px) {
  .learn-grid {
    grid-template-columns: 1fr;
  }
  .learn-heading {
    font-size: 32px;
  }
  .learn-img-wrap {
    height: 300px;
  }
}

/* mobile-type */
@media (max-width: 767px) {
  .learn-label { font-size: 12px; }
}
</style>
