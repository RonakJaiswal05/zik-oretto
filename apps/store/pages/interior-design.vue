<template>
  <div class="w-full living-page" style="overflow-x:clip;">
    <TheNavbar />
    <main>
    <LivingHero
      line1="Interior design,"
      line2="drawn and delivered."
      context="Interior Design"
      image="/living/interior-hero-2400.webp"
      image-srcset="/living/courtyard-villa-1-800.webp 800w, /living/courtyard-villa-1-1600.webp 1600w, /living/interior-hero-2400.webp 2400w"
      image-alt="Living room with a low white sofa and a woven pendant, open to a pool terrace"
      :secondary="{ label: 'See the Work', to: '#projects' }"
    />
    <InteriorServices />
    <InteriorProjects />
    <LivingCTA
      line1="Have a space"
      line2="in mind?"
      sub="Share a few details and we will be in touch to talk it through."
      context="Interior Design"
    />
    </main>
    <TheFooter />
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title:         'Interior Design — Oretto Living',
  description:   'Interior design by Oretto: design and execution, from the first drawing to the finished space.',
  ogTitle:       'Interior Design — Oretto Living',
  ogDescription: 'Design and execution, from the first drawing to the finished space.',
  ogImage:       '/living/courtyard-villa-1-1600.webp',
})

useHead({
  link: [{ rel: 'preload', as: 'image', href: '/living/interior-hero-2400.webp', imagesrcset: '/living/courtyard-villa-1-800.webp 800w, /living/courtyard-villa-1-1600.webp 1600w, /living/interior-hero-2400.webp 2400w', imagesizes: '100vw', fetchpriority: 'high' }],
})
</script>
