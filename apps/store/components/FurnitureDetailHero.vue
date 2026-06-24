<template>
  <section class="relative w-full overflow-hidden" style="height:100vh;min-height:640px;">

    <img
      :src="heroImage"
      :alt="productName"
      class="absolute inset-0 w-full h-full object-cover"
      style="object-position:center 30%;"
    />

    <div class="absolute inset-0" style="background:rgba(0,0,0,0.28);" />

    <div
      class="absolute bottom-10 left-5 md:left-[60px] flex items-center gap-2"
      style="opacity:0;transform:translateY(10px);transition:opacity 0.8s ease 0.3s,transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.3s;"
      :style="visible ? {opacity:'1',transform:'translateY(0)'} : {}"
    >
      <NuxtLink to="/furniture" style="font-family:'Instrument Sans',sans-serif;font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:rgba(255,255,255,0.5);">
        Furniture
      </NuxtLink>
      <span style="color:rgba(255,255,255,0.3);font-size:11px;">/</span>
      <span style="font-family:'Instrument Sans',sans-serif;font-size:11px;text-transform:uppercase;letter-spacing:0.12em;color:rgba(255,255,255,0.9);">
        {{ productName }}
      </span>
    </div>

    <div
      class="absolute inset-0 flex items-center justify-center"
      style="opacity:0;transition:opacity 1s ease 0.5s;"
      :style="visible ? {opacity:'1'} : {}"
    >
      <div class="play-btn group cursor-pointer">
        <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
          <circle cx="26" cy="26" r="25" stroke="rgba(255,255,255,0.55)" stroke-width="1"/>
          <path d="M22 19l13 7-13 7V19z" fill="white" fill-opacity="0.85"/>
        </svg>
      </div>
    </div>

  </section>
</template>

<script setup lang="ts">
const product     = inject<any>('furnitureProduct', null)
const heroImage   = computed(() => product?.heroImage || '/Image1.webp')
const productName = computed(() => product?.name      || 'The Axis Chair')

const visible = ref(false)
onMounted(() => { setTimeout(() => { visible.value = true }, 200) })
</script>
