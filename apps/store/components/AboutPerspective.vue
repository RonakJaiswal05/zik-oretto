<template>
  <section ref="sectionEl" class="about-persp">

    <!-- Large heading -->
    <h2 class="persp-heading" :class="{ 'persp-heading--in': visible }">
      We do not define taste, taste defines itself<br>
      through recognition in what is chosen, and<br>
      what is left behind.
    </h2>

    <!-- Two-column copy -->
    <div class="persp-copy" :class="{ 'persp-copy--in': visible }">
      <p class="persp-copy-col">
        Oretto is built on a way of seeing. A quiet understanding of proportion, restraint, and intent. We do not create to impress, we create to align with those who already know what feels right.
      </p>
      <p class="persp-copy-col persp-copy-col--right">
        This is not design for everyone. It is for those who recognize precision without explanation, who value certainty over excess, and presence over noise. What we create does not demand attention. It holds it effortlessly, and without question.
      </p>
    </div>

    <!-- Three-column: image + title + body -->
    <div class="persp-grid">

      <div
        v-for="(item, i) in pillars"
        :key="i"
        class="persp-card"
        :class="{ 'persp-card--in': visible }"
        :style="{ transitionDelay: visible ? `${0.15 + i * 0.12}s` : '0s' }"
      >
        <div class="persp-img-wrap">
          <img
            :src="item.img"
            :alt="item.title"
            class="persp-img"
          />
        </div>
        <div class="persp-card-meta">
          <span class="persp-card-title">{{ item.title }}</span>
          <span class="persp-card-sub"> —{{ item.sub }}</span>
        </div>
        <p class="persp-card-body">{{ item.body }}</p>
      </div>

    </div>

  </section>
</template>

<script setup lang="ts">
const sectionEl = ref<HTMLElement | null>(null)
const visible   = ref(false)

const pillars = [
  {
    img:   '/Image11.webp',
    title: 'Creative Direction',
    sub:   'Identity without noise',
    body:  'A visual language that speaks with precision and restraint, clear, composed, and unmistakable.',
  },
  {
    img:   '/Image5.webp',
    title: 'Design',
    sub:   'Form that feels inevitable',
    body:  'We shape objects and spaces that resolve function into clarity, nothing added, nothing forced.',
  },
  {
    img:   '/Image12.webp',
    title: 'Communication',
    sub:   'Words that hold weight',
    body:  'Every word is chosen, not filled. Said simply, meant completely, confidence without excess.',
  },
]

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.06 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
})
</script>

<style scoped>
.about-persp {
  width: 100%;
  background: #fff;
  padding: clamp(60px, 8vw, 110px) clamp(20px, 5vw, 80px);
}

/* ── Heading ── */
.persp-heading {
  font-family: 'Instrument Sans', sans-serif;
  font-weight: 400;
  font-size: clamp(32px, 4vw, 52px);
  line-height: 1.1;
  letter-spacing: -0.04em;
  color: #111;
  margin: 0 0 clamp(48px, 7vw, 90px);
  opacity: 0;
  transform: translateY(16px);
  transition: opacity 0.9s ease, transform 0.9s cubic-bezier(0.16,1,0.3,1);
}
.persp-heading--in { opacity: 1; transform: translateY(0); }

/* ── Two-column copy ── */
.persp-copy {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(32px, 6vw, 100px);
  margin-bottom: clamp(56px, 8vw, 110px);
  opacity: 0;
  transform: translateY(12px);
  transition: opacity 0.9s ease 0.1s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s;
}
.persp-copy--in { opacity: 1; transform: translateY(0); }

.persp-copy-col {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 28px;
  font-weight: 400;
  line-height: 1.45;
  letter-spacing: -0.02em;
  color: #111;
  margin: 0;
}

.persp-copy-col--right {
  font-size: 22px;
  line-height: 1.55;
}

/* ── Three-column grid ── */
.persp-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(20px, 3vw, 40px);
}

.persp-card {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 0.8s ease, transform 0.8s cubic-bezier(0.16,1,0.3,1);
}
.persp-card--in { opacity: 1; transform: translateY(0); }

/* Image */
.persp-img-wrap {
  width: 100%;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  border-radius: 2px;
  margin-bottom: 18px;
  position: relative;
}
.persp-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  display: block;
  transform: scale(1);
  transition: transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  will-change: transform;
}
.persp-img-wrap:hover .persp-img {
  transform: scale(1.07);
}

/* Card meta */
.persp-card-meta {
  margin-bottom: 10px;
}
.persp-card-title {
  font-family: 'Playfair Display', serif;
  font-style: italic;
  font-weight: 400;
  font-size: 28px;
  color: #111;
  letter-spacing: -0.01em;
}
.persp-card-sub {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 10px;
  font-weight: 400;
  color: rgba(17,17,17,0.4);
  letter-spacing: 0.02em;
}

/* Card body */
.persp-card-body {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 22px;
  font-weight: 400;
  line-height: 1.55;
  letter-spacing: -0.02em;
  color: #444;
  margin: 0;
}

@media (max-width: 768px) {
  .persp-copy  { grid-template-columns: 1fr; }
  .persp-grid  { grid-template-columns: 1fr; }
}

/* mobile-type */
@media (max-width: 767px) {
  .persp-card-sub { font-size: 11px; }
}
</style>
