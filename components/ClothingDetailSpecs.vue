<template>
  <section ref="sectionEl" class="w-full bg-white px-5 md:px-[60px]" style="padding-top:80px;padding-bottom:80px;">

    <div
      class="specs-grid"
      style="opacity:0;transform:translateY(16px);transition:opacity 0.9s ease 0.1s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s;"
      :style="visible ? {opacity:'1',transform:'translateY(0)'} : {}"
    >

      <div class="specs-left">
        <h2 style="font-family:'Instrument Sans',sans-serif;font-weight:400;font-size:clamp(28px,3vw,42px);letter-spacing:-0.04em;color:#111;margin-bottom:40px;">
          Key <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;">details</em>
        </h2>

        <div class="specs-list">
          <div
            v-for="spec in specs"
            :key="spec.label"
            class="spec-row"
            :class="{ open: openSpec === spec.label }"
            @click="openSpec = openSpec === spec.label ? null : spec.label"
          >
            <div class="spec-header">
              <p class="spec-label">{{ spec.label }}</p>
              <button class="spec-toggle" :aria-label="openSpec === spec.label ? 'Collapse' : 'Expand'">
                <svg
                  width="14" height="14" viewBox="0 0 14 14" fill="none"
                  style="transition: transform 0.35s cubic-bezier(0.16,1,0.3,1);"
                  :style="openSpec === spec.label ? 'transform:rotate(45deg)' : ''"
                >
                  <path d="M7 1v12M1 7h12" stroke="#111" stroke-width="1.2" stroke-linecap="round"/>
                </svg>
              </button>
            </div>
            <div class="spec-body">
              <div class="spec-body-inner">
                <p class="spec-value">{{ spec.value }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
const sectionEl = ref<HTMLElement | null>(null)
const visible   = ref(false)
const openSpec  = ref<string | null>(null)

const specs = [
  { label: 'Fabric',       value: '100% Silk Chiffon — lightweight, breathable, with a natural luminous sheen.' },
  { label: 'Fit',          value: 'Relaxed through the body, true to size. Model is 175 cm and wears size S.' },
  { label: 'Sizing',       value: 'Available in XS, S, M, L, XL. Measurements available in the size guide.' },
  { label: 'Care',         value: 'Dry clean only. Store away from direct sunlight to preserve colour and drape.' },
  { label: 'Construction', value: 'Hand-finished ruffled trim. Interior seams are French-seamed for clean finishing.' },
  { label: 'Origin',       value: 'Handcrafted in Italy. Each piece made in limited runs.' },
]

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.04 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
  setTimeout(() => { visible.value = true }, 1400)
})
</script>

<style scoped>
.specs-grid { display: block; }
.specs-left { width: 100%; }

.specs-list { display: flex; flex-direction: column; }

.spec-row {
  border-top: 1px solid rgba(17,17,17,0.08);
  cursor: pointer;
  user-select: none;
}
.spec-row:last-child { border-bottom: 1px solid rgba(17,17,17,0.08); }

.spec-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 0;
  gap: 16px;
}

.spec-toggle {
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  transition: background 0.2s;
}
.spec-row:hover .spec-toggle { background: rgba(17,17,17,0.05); }

.spec-body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.4s cubic-bezier(0.16,1,0.3,1);
}
.spec-row.open .spec-body { grid-template-rows: 1fr; }

.spec-body-inner {
  overflow: hidden;
  padding-bottom: 0;
  transition: padding-bottom 0.4s cubic-bezier(0.16,1,0.3,1);
}
.spec-row.open .spec-body-inner { padding-bottom: 20px; }

.spec-label {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 28px;
  color: #111;
  letter-spacing: -0.02em;
}
.spec-value {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 13px;
  color: rgba(17,17,17,0.45);
  letter-spacing: -0.01em;
  line-height: 1.7;
}
</style>
