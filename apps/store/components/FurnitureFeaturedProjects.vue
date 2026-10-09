<template>
  <!-- Custom cursor -->
  <Teleport to="body">
    <div
      ref="cursorEl"
      class="pointer-events-none fixed z-[9999]"
      style="top:0;left:0;will-change:transform;"
      :style="{ transform: `translate(${cursorX - 36}px, ${cursorY - 36}px)`, opacity: cursorVisible ? 1 : 0, transition: 'opacity 0.25s ease' }"
    >
      <svg width="72" height="72" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Filled circle -->
        <circle cx="36" cy="36" r="35" fill="#778B6C"/>
        <!-- Arrow pointing northeast -->
        <line x1="27" y1="45" x2="45" y2="27" stroke="white" stroke-width="1.8" stroke-linecap="round"/>
        <polyline points="33,27 45,27 45,39" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      </svg>
    </div>
  </Teleport>

  <section
    ref="sectionEl"
    class="w-full min-h-[100svh] md:h-screen bg-white flex flex-col justify-center overflow-hidden py-16 md:py-0"
    @mousemove="onMouseMove"
  >

    <!-- Header row -->
    <div class="flex items-center justify-between px-4 md:px-[27px] mb-6 md:mb-8">
      <div>
        <p class="label-xs text-oretto-ink/35 mb-2">{ Featured Projects }</p>
      </div>
      <!-- Arrows -->
      <div class="flex items-center gap-2">
        <button
          class="w-9 h-9 rounded-full border border-oretto-ink/12 flex items-center justify-center hover:bg-oretto-dark hover:text-white hover:border-oretto-dark transition-all duration-200"
          aria-label="Previous"
          @click="scroll(-1)"
        >
          <svg class="w-3 h-3" viewBox="0 0 12 12" fill="none">
            <path d="M8 2L4 6l4 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <button
          class="w-9 h-9 rounded-full border border-oretto-ink/12 flex items-center justify-center hover:bg-oretto-dark hover:text-white hover:border-oretto-dark transition-all duration-200"
          aria-label="Next"
          @click="scroll(1)"
        >
          <svg class="w-3 h-3" viewBox="0 0 12 12" fill="none">
            <path d="M4 2l4 4-4 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
    </div>

    <!-- Divider -->
    <div class="border-t border-oretto-ink/8 mx-4 md:mx-[27px] mb-6 md:mb-8" />

    <!-- Cards track — 2 full + 1 partial visible -->
    <div
      ref="track"
      class="flex gap-4 md:gap-5 overflow-x-auto scrollbar-hide scroll-smooth px-4 md:px-[27px]"
    >
      <NuxtLink
        v-for="(project, i) in projects"
        :key="project.id"
        to="/furniture-detail"
        class="group flex-none"
        style="cursor:none;"
        :style="cardStyle"
        @mouseenter="cursorVisible = canHover"
        @mouseleave="cursorVisible = false"
      >
        <!-- Image -->
        <div class="relative overflow-hidden mb-4" style="aspect-ratio:4/3;">
          <img
            :src="project.image"
            :alt="project.title"
            class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <!-- Hover overlay -->
          <div class="absolute inset-0 bg-black/0 group-hover:bg-black/08 transition-colors duration-500" />
        </div>
        <!-- Info row -->
        <div class="flex items-end justify-between pr-1">
          <div>
            <p class="label-xs text-oretto-ink/35 mb-1.5">{{ project.category }}</p>
            <h3
              v-rise
              style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:#111111;letter-spacing:-0.02em;line-height:1.4;"
            >{{ project.title }}</h3>
          </div>
          <span
            class="flex items-center gap-1.5 label-xs text-oretto-ink/40 group-hover:text-oretto-ink transition-colors duration-200 pb-0.5"
          >
            View
            <svg class="w-3 h-3" viewBox="0 0 12 12" fill="none">
              <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
        </div>
      </NuxtLink>
    </div>

  </section>
</template>

<script setup lang="ts">
const track      = ref<HTMLElement | null>(null)
const sectionEl  = ref<HTMLElement | null>(null)
const cursorEl   = ref<HTMLElement | null>(null)
const cursorX    = ref(0)
const cursorY    = ref(0)
const cursorVisible = ref(false)
const canHover      = ref(true)

let rafId = 0
let targetX = 0
let targetY = 0

function onMouseMove(e: MouseEvent) {
  targetX = e.clientX
  targetY = e.clientY
  if (!rafId) rafId = requestAnimationFrame(animateCursor)
}

function animateCursor() {
  rafId = 0
  cursorX.value += (targetX - cursorX.value) * 0.18
  cursorY.value += (targetY - cursorY.value) * 0.18
  if (Math.abs(targetX - cursorX.value) > 0.3 || Math.abs(targetY - cursorY.value) > 0.3) {
    rafId = requestAnimationFrame(animateCursor)
  } else {
    cursorX.value = targetX
    cursorY.value = targetY
  }
}

onMounted(() => { canHover.value = window.matchMedia('(hover: hover)').matches })
onUnmounted(() => { cancelAnimationFrame(rafId) })

const projects = [
  { id: 1, category: 'Living',  title: 'Where days slow down',      image: 'https://f005.backblazeb2.com/file/oretto-media/uploads/2026/08/d000f64a8569-featured-project-1.webp' },
  { id: 2, category: 'Storage', title: 'Objects worth keeping',     image: 'https://f005.backblazeb2.com/file/oretto-media/uploads/2026/08/b54a76cd05a1-featured-project-2.webp' },
  { id: 3, category: 'Details', title: 'Made to be touched',        image: 'https://f005.backblazeb2.com/file/oretto-media/uploads/2026/08/d951cf75293d-featured-project-3.webp' },
  { id: 4, category: 'Dining',  title: 'Gathered around the table', image: 'https://f005.backblazeb2.com/file/oretto-media/uploads/2026/08/b8d80fb5ba6b-featured-project-4.webp' },
  { id: 5, category: 'Terrace', title: 'Shade, stillness, quiet',   image: 'https://f005.backblazeb2.com/file/oretto-media/uploads/2026/08/a13fb26db31e-featured-project-5.webp' },
]

// Responsive card width: ~1.25 cards on phones, ~1.7 on tablets, 2 + a peek on desktop
const vw = ref(1280)
function syncVw() { vw.value = window.innerWidth }
onMounted(() => { syncVw(); window.addEventListener('resize', syncVw, { passive: true }) })
onUnmounted(() => window.removeEventListener('resize', syncVw))

const cardStyle = computed(() => {
  if (vw.value < 640)  return 'width:calc((100% - 16px) / 1.25)'
  if (vw.value < 1024) return 'width:calc((100% - 20px) / 1.7)'
  return 'width:calc((100% - 40px) / 2.3)'
})

function scroll(dir: number) {
  if (!track.value) return
  const card = track.value.children[0] as HTMLElement
  if (!card) return
  const cardWidth = card.offsetWidth + 20
  track.value.scrollBy({ left: dir * cardWidth, behavior: 'smooth' })
}
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar { display: none; }
.scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
</style>
