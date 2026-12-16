<template>
  <ClientOnly>
  <Teleport to="body">
    <Transition name="lb">
      <div
        v-if="index !== null && current"
        ref="rootEl"
        class="lb-root"
        role="dialog"
        aria-modal="true"
        :aria-label="title"
        tabindex="-1"
        @click.self="close"
      >
        <figure class="lb-figure" @click.self="close">
          <img
            :key="current.base"
            :src="`${current.base}-1600.webp`"
            :srcset="`${current.base}-800.webp 800w, ${current.base}-1600.webp 1600w`"
            sizes="100vw"
            width="1600"
            height="900"
            :alt="current.alt"
            class="lb-img"
          />
          <figcaption class="lb-caption" aria-live="polite">
            <span aria-hidden="true">{{ current.alt }}</span>
            <span class="lb-count">{{ (index ?? 0) + 1 }} / {{ images.length }}</span>
          </figcaption>
        </figure>

        <button ref="closeBtn" type="button" class="lb-btn lb-close" aria-label="Close" @click="close">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
          </svg>
        </button>
        <template v-if="images.length > 1">
          <button type="button" class="lb-btn lb-prev" aria-label="Previous image" @click="step(-1)">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M8 2L4 6l4 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <button type="button" class="lb-btn lb-next" aria-label="Next image" @click="step(1)">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M4 2l4 4-4 4" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </template>
      </div>
    </Transition>
  </Teleport>
  </ClientOnly>
</template>

<script setup lang="ts">
import type { LivingImage } from '~/composables/useLivingProjects'

const props = defineProps<{ images: LivingImage[]; title: string }>()
const index = defineModel<number | null>({ default: null })

const rootEl   = ref<HTMLElement | null>(null)
const closeBtn = ref<HTMLButtonElement | null>(null)
const current  = computed(() => (index.value === null ? null : props.images[index.value]))
let opener: HTMLElement | null = null

function close() { index.value = null }
function step(dir: number) {
  if (index.value === null) return
  const n = props.images.length
  index.value = (index.value + dir + n) % n
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape')      { e.preventDefault(); close() }
  else if (e.key === 'ArrowRight') { e.preventDefault(); step(1) }
  else if (e.key === 'ArrowLeft')  { e.preventDefault(); step(-1) }
  else if (e.key === 'Tab' && rootEl.value) {
    // Keep focus inside the viewer
    const items = Array.from(rootEl.value.querySelectorAll<HTMLElement>('button'))
    const first = items[0], last = items[items.length - 1]
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
  }
}

watch(() => index.value === null, async (closed) => {
  const lenis = (window as any).__lenis
  if (!closed) {
    opener = document.activeElement as HTMLElement | null
    document.documentElement.style.overflow = 'hidden'
    lenis?.stop()
    document.addEventListener('keydown', onKey)
    await nextTick()
    closeBtn.value?.focus()
  } else {
    document.documentElement.style.overflow = ''
    lenis?.start()
    document.removeEventListener('keydown', onKey)
    opener?.focus()
    opener = null
  }
})

onUnmounted(() => {
  document.removeEventListener('keydown', onKey)
  document.documentElement.style.overflow = ''
  ;(window as any).__lenis?.start()
})
</script>

<style scoped>
.lb-root {
  position: fixed; inset: 0; z-index: 9997;
  background: rgba(15, 14, 13, 0.96);
  display: flex; align-items: center; justify-content: center;
  padding: 64px 16px 72px;
}
.lb-figure {
  margin: 0; width: 100%; height: 100%;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px;
}
.lb-img {
  width: auto; height: auto;
  max-width: min(100%, 1600px); max-height: calc(100% - 48px);
  object-fit: contain; display: block;
  animation: lb-in 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
@keyframes lb-in { from { opacity: 0; transform: scale(0.985); } to { opacity: 1; transform: none; } }
.lb-caption {
  width: 100%; max-width: 1600px;
  display: flex; justify-content: space-between; gap: 24px;
  font-family: 'Instrument Sans', sans-serif; font-size: 13px; letter-spacing: -0.01em; line-height: 1.5;
  color: rgba(237, 236, 233, 0.72);
}
.lb-count { font-variant-numeric: tabular-nums; flex-shrink: 0; color: rgba(237, 236, 233, 0.5); }

.lb-btn {
  position: absolute;
  width: 44px; height: 44px; border-radius: 9999px;
  display: flex; align-items: center; justify-content: center;
  color: #EDECE9; border: 1px solid rgba(237, 236, 233, 0.25); background: transparent;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}
.lb-btn:hover { background: #EDECE9; color: #262524; border-color: #EDECE9; }
.lb-btn:focus-visible { outline: 1px solid #EDECE9; outline-offset: 3px; }
.lb-close { top: 12px; right: 16px; }
.lb-prev  { left: 16px;  top: 50%; transform: translateY(-50%); }
.lb-next  { right: 16px; top: 50%; transform: translateY(-50%); }

@media (max-width: 767px) {
  .lb-prev, .lb-next { top: auto; bottom: 14px; transform: none; }
  .lb-caption { font-size: 12px; }
}

.lb-enter-active, .lb-leave-active { transition: opacity 0.25s ease; }
.lb-enter-from, .lb-leave-to { opacity: 0; }

@media (prefers-reduced-motion: reduce) {
  .lb-img { animation: none; }
}
</style>
