<template>
  <section ref="sectionEl" class="w-full bg-white" style="padding-top:80px;padding-bottom:80px;">

    <div
      class="product-grid"
      style="opacity:0;transform:translateY(18px);transition:opacity 0.9s ease 0.1s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s;"
      :style="visible ? {opacity:'1',transform:'translateY(0)'} : {}"
    >

      <!-- LEFT — text -->
      <div class="product-left">
        <p class="label-xs text-oretto-ink/35 mb-6">{ Ready to Wear }</p>

        <h1 style="font-family:'Instrument Sans',sans-serif;font-weight:400;font-size:clamp(36px,4vw,58px);letter-spacing:-0.04em;line-height:1.06;color:#111;margin-bottom:28px;">
          Lace Ruffle Blouse
        </h1>

        <p style="font-family:'Instrument Sans',sans-serif;font-size:13.5px;color:rgba(17,17,17,0.5);line-height:1.85;letter-spacing:-0.01em;max-width:420px;margin-bottom:36px;">
          Softness as a statement. The Lace Ruffle Blouse refuses quietness — its layered edges carry movement before the body does. Worn once, remembered always.
        </p>

        <!-- Divider -->
        <div style="border-top:1px solid rgba(17,17,17,0.08);margin-bottom:28px;" />

        <!-- Size selector -->
        <div style="margin-bottom:28px;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
            <p style="font-family:'Instrument Sans',sans-serif;font-size:10px;text-transform:uppercase;letter-spacing:0.13em;color:rgba(17,17,17,0.35);">Size</p>
            <button style="font-family:'Instrument Sans',sans-serif;font-size:10px;text-transform:uppercase;letter-spacing:0.1em;color:rgba(17,17,17,0.4);text-decoration:underline;background:none;border:none;cursor:pointer;padding:0;">Size guide</button>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button
              v-for="s in sizes"
              :key="s"
              class="size-btn"
              :class="{ active: selectedSize === s }"
              @click="selectedSize = s"
            >{{ s }}</button>
          </div>
        </div>

        <!-- Colour swatches -->
        <div style="margin-bottom:32px;">
          <p style="font-family:'Instrument Sans',sans-serif;font-size:10px;text-transform:uppercase;letter-spacing:0.13em;color:rgba(17,17,17,0.35);margin-bottom:12px;">
            Colour — <span style="color:#111;text-transform:none;letter-spacing:0;">{{ selectedColour }}</span>
          </p>
          <div style="display:flex;gap:10px;">
            <button
              v-for="c in colours"
              :key="c.name"
              class="swatch-btn"
              :class="{ active: selectedColour === c.name }"
              :style="{ background: c.hex }"
              :aria-label="c.name"
              @click="selectedColour = c.name"
            />
          </div>
        </div>

        <!-- Quick spec -->
        <div style="display:flex;gap:32px;margin-bottom:40px;">
          <div>
            <p style="font-family:'Instrument Sans',sans-serif;font-size:10px;text-transform:uppercase;letter-spacing:0.13em;color:rgba(17,17,17,0.35);margin-bottom:6px;">Fabric</p>
            <p style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:#111;letter-spacing:-0.01em;">100% Silk Chiffon</p>
          </div>
          <div>
            <p style="font-family:'Instrument Sans',sans-serif;font-size:10px;text-transform:uppercase;letter-spacing:0.13em;color:rgba(17,17,17,0.35);margin-bottom:6px;">Origin</p>
            <p style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:#111;letter-spacing:-0.01em;">Handcrafted in Italy</p>
          </div>
        </div>

        <!-- CTA buttons -->
        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:48px;">
          <a href="/contact" class="cta-pill-dark">
            Request a Consultation
            <svg style="width:11px;height:11px;flex-shrink:0;" viewBox="0 0 12 12" fill="none">
              <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
        </div>
      </div>

      <!-- RIGHT — main image -->
      <div class="product-right">
        <div style="position:relative;width:100%;height:100%;overflow:hidden;">
          <NuxtImg
            src="/Cloth 1.webp"
            alt="Lace Ruffle Blouse"
            loading="lazy"
            class="w-full h-full object-cover transition-all duration-700"
          />
        </div>
      </div>

    </div>

  </section>
</template>

<script setup lang="ts">
const sectionEl    = ref<HTMLElement | null>(null)
const visible      = ref(false)
const selectedSize   = ref('M')
const selectedColour = ref('Ivory')

const sizes   = ['XS', 'S', 'M', 'L', 'XL']
const colours = [
  { name: 'Ivory',   hex: '#F5F0E8' },
  { name: 'Blush',   hex: '#E8C5B8' },
  { name: 'Midnight', hex: '#1C1C2E' },
]

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.06 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
  setTimeout(() => { visible.value = true }, 1000)
})
</script>

<style scoped>
.product-grid {
  display: flex;
  flex-direction: column;
  gap: 48px;
  padding: 80px 20px 80px;
}

@media (min-width: 768px) {
  .product-grid {
    flex-direction: row;
    gap: 0;
    padding: 0 60px 0 0;
    height: 680px;
  }
}

.product-left {
  width: 100%;
  padding: 20px 0;
}

.product-right {
  width: 100%;
  min-height: 420px;
}

@media (min-width: 768px) {
  .product-left {
    width: 46%;
    padding: 0 60px 0 60px;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    overflow-y: auto;
  }
  .product-right {
    width: 54%;
    height: 100%;
    border-radius: 4px;
    overflow: hidden;
  }
}

.size-btn {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 12px;
  letter-spacing: 0.04em;
  color: rgba(17,17,17,0.55);
  border: 1px solid rgba(17,17,17,0.14);
  background: transparent;
  width: 44px;
  height: 44px;
  border-radius: 4px;
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s, background 0.2s;
}
.size-btn:hover {
  border-color: #111;
  color: #111;
}
.size-btn.active {
  background: #111;
  color: #fff;
  border-color: #111;
}

.swatch-btn {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid transparent;
  cursor: pointer;
  padding: 0;
  outline-offset: 2px;
  transition: outline 0.2s;
}
.swatch-btn.active {
  outline: 1.5px solid #111;
}
</style>
