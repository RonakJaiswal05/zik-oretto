<template>
  <div class="w-full living-page" style="overflow-x:clip;">
    <TheNavbar />
    <main>
    <LivingHero
      line1="Oretto Living."
      line2="Every room, considered."
      context="Oretto Living"
      :secondary="{ label: 'Explore', to: '#living-categories' }"
    />
    <LivingStatement
      line1="Interiors and furniture,"
      line2="designed as one."
      body="Oretto Living brings our interior design and our furniture under one roof, so a room and everything in it are considered together."
    />
    <LivingCategories />
    <FurnitureFeaturedProjects
      :heading="['Spaces we have', 'designed.']"
      :items="projectCards"
      enquire-context="Interior Design"
      :all-link="{ label: 'All Projects', to: '/interior-design' }"
      compact
    />
    <LivingFurniture />
    <LivingCTA
      line1="Begin with"
      line2="a conversation."
      sub="Tell us about the space, and we will take it from there."
      context="Oretto Living"
    />
    </main>
    <TheFooter />
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title:         'Oretto Living — Interior Design and Furniture',
  description:   'Oretto Living brings Oretto’s interior design and furniture under one roof, so a room and everything in it are considered together.',
  ogTitle:       'Oretto Living',
  ogDescription: 'Interior design and furniture by Oretto, designed as one.',
  ogImage:       '/living/stone-timber-residence-2-1600.webp',
})

const projectCards = livingProjects.map(p => ({
  id:       p.slug,
  category: p.kind,
  title:    p.title,
  image:    `${p.images[0].base}-1600.webp`,
  srcset:   livingSrcset(p.images[0]),
  alt:      p.images[0].alt,
  to:       `/interior-design#${p.slug}`,
}))
</script>
