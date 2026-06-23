<template>
  <section
    ref="sectionEl"
    class="founder-quote"
    :class="{ 'founder-quote--in': visible }"
  >
    <div class="quote-inner">
      <blockquote class="quote-text">
        "Oretto is not about being different.<br>
        It is about being exact.<br>
        Every piece <em>reflects</em> a way of seeing,<br>
        measured, intentional, and lasting."
      </blockquote>
      <p class="quote-attr">
        <em class="attr-label">Founder's Note</em>
        <span class="attr-sep"> — </span>
        <span class="attr-name">Mohammed Aamir</span>
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
const sectionEl = ref<HTMLElement | null>(null)
const visible   = ref(false)

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.2 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
})
</script>

<style scoped>
.founder-quote {
  position: relative;
  width: 100%;
  min-height: 60vh;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1);
}
.founder-quote--in {
  opacity: 1;
  transform: translateY(0);
}

.quote-inner {
  padding: 0 clamp(24px, 8vw, 120px);
}

.quote-text {
  font-family: 'Instrument Sans', sans-serif;
  font-weight: 400;
  font-size: clamp(28px, 3.6vw, 52px);
  line-height: 1.2;
  letter-spacing: -0.04em;
  color: #111;
  margin: 0 0 clamp(24px, 3vw, 40px);
  max-width: 780px;
}

.quote-text em {
  font-family: 'Playfair Display', serif;
  font-style: italic;
  font-weight: 400;
}

.quote-attr {
  font-size: 13px;
  color: #111;
  margin: 0;
  letter-spacing: 0.01em;
}

.attr-label {
  font-family: 'Playfair Display', serif;
  font-style: italic;
  font-weight: 400;
}

.attr-sep,
.attr-name {
  font-family: 'Instrument Sans', sans-serif;
  font-weight: 400;
}
</style>
