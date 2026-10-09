<template>
  <section ref="sectionEl" class="w-full bg-white relative overflow-hidden flex flex-col items-center justify-center py-24 md:py-0 md:h-screen">

    <!-- Watermark -->
    <div class="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
      <svg viewBox="33 -2 35 26" fill="none" xmlns="http://www.w3.org/2000/svg"
        class="h-[55vw] md:h-[80vh] w-auto opacity-[0.06]" aria-hidden="true">
        <path d="M66.1173 10.7383C66.1271 16.676 61.2741 21.529 55.3397 21.5192C49.4413 21.5093 44.6636 16.7349 44.6243 10.8137C44.5817 4.81699 49.3201 0.0327691 55.3265 0.0065542C61.3035 -0.0196607 66.1107 4.75801 66.1205 10.735L66.1173 10.7383ZM55.2905 19.3433C60.0354 19.3663 63.9119 15.5618 63.9578 10.8399C64.007 6.05565 60.1435 2.14307 55.3626 2.13979C50.6439 2.13652 46.7575 5.99011 46.7313 10.7022C46.7051 15.3882 50.598 19.3171 55.2872 19.3401L55.2905 19.3433Z" fill="#262524"/>
        <path d="M49.5987 0.829049C48.5337 1.72363 47.6817 2.36262 46.194 2.21844C42.6616 1.87437 39.8664 3.40466 38.1133 6.48164C36.3864 9.50946 36.4945 12.6487 38.4443 15.5389C40.4235 18.475 43.3235 19.7267 46.8298 19.2286C48.1929 19.0353 48.5894 20.1199 49.5528 20.5722C45.85 22.5481 40.4628 21.2668 37.4415 17.7999C34.1909 14.0709 33.9156 8.45431 36.7894 4.50569C39.7485 0.442379 44.9816 -1.11085 49.602 0.829049H49.5987Z" fill="#262524"/>
        <path d="M51.247 4.14523C52.8789 2.89019 53.1738 2.92296 54.2748 4.44998C56.9815 8.20527 57.0012 13.1795 54.3272 16.9578C53.2066 18.5405 53.0329 18.57 51.2339 17.3969C55.0908 13.0321 55.2317 8.62143 51.247 4.14196V4.14523Z" fill="#262524"/>
      </svg>
    </div>

    <!-- Content -->
    <div class="relative z-10 flex flex-col items-center text-center px-5 md:px-[27px]">

      <p class="label-xs text-oretto-ink/40 mb-8 md:mb-10">Our Philosophy</p>

      <!-- Heading -->
      <div class="mb-4 md:mb-6" style="font-size:clamp(26px,7.4vw,52px);line-height:1.15;letter-spacing:-0.04em;">
        <div class="flex flex-wrap justify-center gap-x-[0.28em]">
          <span v-for="(word, i) in headingWords" :key="'h'+i" :style="wordStyle(word, i)">{{ word.text }}</span>
        </div>
        <div class="flex flex-wrap justify-center gap-x-[0.28em]">
          <span v-for="(word, i) in headingWords2" :key="'h2'+i" :style="wordStyle(word, headingWords.length + i)">{{ word.text }}</span>
        </div>
      </div>

      <!-- Body -->
      <div style="font-size:clamp(26px,7.4vw,52px);line-height:1.15;letter-spacing:-0.04em;">
        <div class="flex flex-wrap justify-center gap-x-[0.28em]">
          <span v-for="(word, i) in bodyWords1" :key="'b1'+i" :style="wordStyle(word, totalHeadingWords + i)">{{ word.text }}</span>
        </div>
        <div class="flex flex-wrap justify-center gap-x-[0.28em]">
          <span v-for="(word, i) in bodyWords2" :key="'b2'+i" :style="wordStyle(word, totalHeadingWords + bodyWords1.length + i)">{{ word.text }}</span>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
const sectionEl = ref<HTMLElement | null>(null)
const scrollProgress = ref(0)
let rafId: number

const headingWords = [
  { text: 'At',       serif: false, green: false },
  { text: 'Oretto,',  serif: false, green: false },
  { text: 'design',   serif: false, green: false },
  { text: 'begins',   serif: false, green: false },
  { text: 'with',     serif: false, green: false },
  { text: 'removal.', serif: true,  green: true  },
]
const headingWords2 = [
  { text: 'We',       serif: false, green: false },
  { text: 'refine,',  serif: false, green: false },
  { text: 'reduce,',  serif: false, green: false },
  { text: 'and',      serif: false, green: false },
  { text: 'distill',  serif: true,  green: true  },
  { text: 'until',    serif: false, green: false },
  { text: 'only',     serif: false, green: false },
  { text: 'what',     serif: false, green: false },
  { text: 'truly',    serif: false, green: false },
  { text: 'matters',  serif: false, green: false },
  { text: 'remains.', serif: false, green: false },
]
const bodyWords1 = [
  { text: 'The',         serif: false, green: false },
  { text: 'result',      serif: false, green: false },
  { text: 'is',          serif: false, green: false },
  { text: 'work',        serif: false, green: false },
  { text: 'that',        serif: false, green: false },
  { text: 'feels',       serif: false, green: false },
  { text: 'effortless,', serif: true,  green: true  },
  { text: 'yet',         serif: false, green: false },
  { text: 'deeply',      serif: false, green: false },
  { text: 'considered,', serif: false, green: false },
  { text: 'spaces',      serif: false, green: false },
  { text: 'that',        serif: false, green: false },
  { text: 'do',          serif: false, green: false },
  { text: 'not',         serif: false, green: false },
  { text: 'seek',        serif: false, green: false },
  { text: 'attention,',  serif: false, green: false },
  { text: 'but',         serif: false, green: false },
  { text: 'hold',        serif: false, green: false },
  { text: 'it',          serif: false, green: false },
  { text: 'quietly.',    serif: true,  green: true  },
]
const bodyWords2 = [
  { text: 'We',          serif: false, green: false },
  { text: 'do',          serif: false, green: false },
  { text: 'not',         serif: false, green: false },
  { text: 'follow',      serif: false, green: false },
  { text: 'trends.',     serif: false, green: false },
  { text: 'We',          serif: false, green: false },
  { text: 'build',       serif: false, green: false },
  { text: 'for',         serif: false, green: false },
  { text: 'permanence.', serif: true,  green: true  },
]

const totalHeadingWords = headingWords.length + headingWords2.length
const totalWords = totalHeadingWords + bodyWords1.length + bodyWords2.length

function wordStyle(word: { serif: boolean; green: boolean }, globalIndex: number) {
  const threshold = (globalIndex / totalWords) * 0.9
  const raw  = (scrollProgress.value - threshold) / 0.1
  const t    = Math.max(0, Math.min(1, raw))
  const opacity = 0.1 + t * 0.9
  const blur    = (1 - t) * 6

  return {
    fontFamily: word.serif ? "'Playfair Display', serif" : "'Instrument Sans', sans-serif",
    fontStyle:  word.serif ? 'italic' : 'normal',
    fontWeight: '400',
    color:      word.green ? '#778B6C' : '#111111',
    opacity,
    filter:     `blur(${blur.toFixed(2)}px)`,
    transition: 'opacity 0.15s ease, filter 0.15s ease',
    display:    'inline-block',
  }
}

function onScroll() {
  rafId = requestAnimationFrame(() => {
    if (!sectionEl.value) return
    const rect  = sectionEl.value.getBoundingClientRect()
    const viewH = window.innerHeight
    const start = viewH * 0.75
    const end   = viewH * -0.1
    const progress = (start - rect.top) / (start - end)
    scrollProgress.value = Math.max(0, Math.min(1, progress))
  })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  // Trigger once on mount for mobile (section may already be in view)
  onScroll()
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(rafId)
})
</script>
