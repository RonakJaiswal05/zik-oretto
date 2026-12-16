<template>
  <section id="projects" class="w-full bg-white px-5 md:px-[27px] pb-8 md:pb-16" style="scroll-margin-top:var(--nav-h);">
    <article
      v-for="project in livingProjects"
      :id="project.slug"
      :key="project.slug"
      class="project border-t border-oretto-ink/8 pt-10 md:pt-14 pb-16 md:pb-24"
    >
      <header class="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8 md:mb-10">
        <div>
          <h2
            v-rise
            class="text-oretto-ink mb-2"
            style="font-family:'Instrument Sans',sans-serif;font-size:clamp(26px,6vw,40px);font-weight:400;letter-spacing:-0.04em;line-height:1.1;"
          >{{ project.title }}</h2>
          <p style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:#6B6B6B;letter-spacing:-0.01em;">{{ project.kind }}</p>
        </div>
        <button
          type="button"
          class="self-start md:self-auto cta-pill border border-oretto-ink/20 text-oretto-ink hover:bg-oretto-dark hover:text-white hover:border-oretto-dark transition-all duration-200"
          @click="open('Interior Design')"
        >
          Enquire About a Similar Space
        </button>
      </header>

      <!-- Lead image -->
      <button
        type="button"
        class="reveal group block w-full relative overflow-hidden mb-3 md:mb-4"
        style="aspect-ratio:16/9;"
        :aria-label="`Open image: ${project.images[0].alt}`"
        @click="openViewer(project.slug, 0)"
      >
        <img
          :src="`${project.images[0].base}-1600.webp`"
          :srcset="livingSrcset(project.images[0])"
          sizes="(min-width: 768px) calc(100vw - 54px), 100vw"
          :alt="project.images[0].alt"
          loading="lazy"
          decoding="async"
          class="w-full h-full object-cover transition-transform duration-[900ms] group-hover:scale-[1.02]"
        />
      </button>

      <!-- The rest of the set -->
      <div
        class="grid grid-cols-2 gap-3 md:gap-4 md:[grid-template-columns:repeat(var(--cols),minmax(0,1fr))]"
        :style="{ '--cols': project.images.length - 1 }"
      >
        <button
          v-for="(img, i) in project.images.slice(1)"
          :key="img.base"
          type="button"
          class="group block relative overflow-hidden"
          :class="{ 'col-span-2 md:col-span-1': (project.images.length - 1) % 2 === 1 && i === 0 }"
          style="aspect-ratio:16/9;"
          :aria-label="`Open image: ${img.alt}`"
          @click="openViewer(project.slug, i + 1)"
        >
          <img
            :src="`${img.base}-800.webp`"
            :srcset="livingSrcset(img)"
            sizes="(min-width: 768px) 25vw, 50vw"
            :alt="img.alt"
            loading="lazy"
            decoding="async"
            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        </button>
      </div>
    </article>

    <ImageLightbox v-model="viewerIndex" :images="viewerImages" :title="viewerTitle" />
  </section>
</template>

<script setup lang="ts">
const { open } = useConsultationModal()

const viewerSlug  = ref<string | null>(null)
const viewerIndex = ref<number | null>(null)
const viewerProject = computed(() => livingProjects.find(p => p.slug === viewerSlug.value) ?? null)
const viewerImages  = computed(() => viewerProject.value?.images ?? [])
const viewerTitle   = computed(() => viewerProject.value?.title ?? '')

function openViewer(slug: string, i: number) {
  viewerSlug.value  = slug
  viewerIndex.value = i
}
</script>

<style scoped>
.project { scroll-margin-top: var(--nav-h); }
.project button:focus-visible { outline: 1px solid #262524; outline-offset: 3px; }

/* The lead image opens like a curtain as it enters, once. Visible by default without JS support. */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .reveal {
      animation: reveal linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 70%;
    }
    @keyframes reveal {
      from { clip-path: inset(14% 6% 0 6%); }
      to   { clip-path: inset(0 0 0 0); }
    }
  }
}
</style>
