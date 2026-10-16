<template>
  <section ref="sectionEl" class="final-banner">

    <!-- Background image -->
    <div class="final-bg">
      <NuxtImg src="/LastBananerABout.webp" alt="" loading="lazy" class="final-bg-img" />
      <div class="final-overlay" />
    </div>

    <!-- Content -->
    <div class="final-content" :class="{ 'final-content--in': visible }">

      <!-- Top row: heading + button -->
      <div class="final-top">
        <h2 class="final-heading">
          If it feels aligned,<br>we can begin.
        </h2>
        <a href="mailto:hello@oretto.com" class="final-btn">
          Send Inquiry
          <svg width="13" height="13" viewBox="0 0 12 12" fill="none">
            <path d="M2 2h8v8M2 10 10 2" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </a>
      </div>

      <!-- Divider -->
      <div class="final-rule" />

      <!-- Bottom: email + address -->
      <div class="final-bottom">
        <a href="mailto:hello@oretto.com" class="final-email">hello@oretto.com</a>
        <p class="final-address">
          Glogowska 161 Street, S-3<br>
          60-126 Poznań
        </p>
      </div>

    </div>

  </section>
</template>

<script setup lang="ts">
const sectionEl = ref<HTMLElement | null>(null)
const visible   = ref(false)

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.1 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
})
</script>

<style scoped>
.final-banner {
  position: relative;
  width: 100%;
  height:100vh;height:100svh;
  overflow: hidden;
}

/* Background */
.final-bg {
  position: absolute;
  inset: 0;
}
.final-bg-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
}
.final-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to right,
    rgba(0,0,0,0.62) 0%,
    rgba(0,0,0,0.28) 55%,
    rgba(0,0,0,0.08) 100%
  );
}

/* Content */
.final-content {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
  min-height:100vh;min-height:100svh;
  padding: 0 clamp(24px, 4vw, 60px);
  opacity: 0;
  transform: translateY(16px);
  transition: opacity 0.9s cubic-bezier(0.16,1,0.3,1), transform 0.9s cubic-bezier(0.16,1,0.3,1);
}
.final-content--in {
  opacity: 1;
  transform: translateY(0);
}

/* Top row */
.final-top {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 0;
}

.final-heading {
  font-family: 'Instrument Sans', sans-serif;
  font-weight: 400;
  font-size: clamp(32px, 4.2vw, 58px);
  line-height: 1.1;
  letter-spacing: -0.04em;
  color: #fff;
  margin: 0;
}

.final-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: 'Instrument Sans', sans-serif;
  font-size: 11px;
  font-weight: 400;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #2a1a0e;
  background: #c8a882;
  border: none;
  padding: 13px 24px;
  border-radius: 100px;
  text-decoration: none;
  white-space: nowrap;
  flex-shrink: 0;
  margin-top: 0;
  margin-bottom: 4px;
  transition: background 0.2s, color 0.2s;
}
.final-btn:hover {
  background: #fff;
  color: #111;
}

/* Divider */
.final-rule {
  height: 1px;
  background: rgba(255,255,255,0.25);
  margin: clamp(20px, 2.5vw, 32px) 0;
}

/* Bottom */
.final-bottom {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.final-email {
  font-family: 'Instrument Sans', sans-serif;
  font-weight: 400;
  font-size: clamp(24px, 3vw, 40px);
  letter-spacing: -0.03em;
  color: #fff;
  text-decoration: none;
  line-height: 1;
}
.final-email:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.final-address {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 13px;
  font-weight: 400;
  line-height: 1.6;
  letter-spacing: -0.01em;
  color: rgba(255,255,255,0.65);
  margin: 0;
}

/* mobile-type */
@media (max-width: 767px) {
  .final-btn { font-size: 12px; }
}
</style>
