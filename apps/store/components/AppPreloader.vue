<template>
  <div
    v-if="visible"
    class="preloader fixed inset-0 z-[9999] flex flex-col items-center justify-center select-none overflow-hidden"
    :class="{ 'preloader--exit': exiting }"
  >
    <!-- Background -->
    <div class="absolute inset-0" style="background:#0f0e0d;" />

    <!-- Main content -->
    <div class="relative z-10 flex flex-col items-center">

      <!-- Logo symbol — stroke draw animation -->
      <div class="logo-symbol" :class="{ 'logo-symbol--in': phase >= 1 }">
        <svg class="w-[110px] h-auto md:w-[160px]" viewBox="0 0 103 53" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path class="draw-path" style="animation-delay:0s"
            d="M45.4534 50.834H55.959V52.905C55.4806 52.9246 55.0447 52.9607 54.6089 52.9607C51.6204 52.9607 48.6188 52.8001 45.6402 52.9836C39.152 53.3867 31.661 45.6205 36.17 36.8942C38.1263 33.1127 41.4687 31.1433 45.7745 31.1302C50.0803 31.1171 53.2425 33.1717 55.4642 36.809C55.9459 37.5987 55.8607 38.146 55.2676 38.8603C52.0464 42.727 48.8777 46.6396 45.4501 50.834H45.4534ZM37.058 42.6877C37.117 45.5353 38.7653 48.1371 41.7374 49.9656C42.4649 50.4146 42.9859 50.4113 43.5987 49.651C46.6298 45.8958 49.7035 42.1765 52.8198 38.49C53.4227 37.779 53.2589 37.3268 52.7772 36.7074C50.4866 33.7648 46.5052 32.5622 42.963 33.7746C39.4436 34.9805 37.0875 38.2607 37.0613 42.6877H37.058Z"
            fill="white" />
          <path class="draw-path" style="animation-delay:0.08s"
            d="M10.8857 31.0909C16.9348 31.0647 21.837 35.9046 21.8862 41.9471C21.9353 48.0388 17.0331 52.9869 10.9415 52.9934C4.90875 52.9967 0.00656036 48.1044 6.62998e-06 42.0651C-0.0065471 36.0095 4.84649 31.1171 10.8857 31.0909ZM19.7169 42.0061C19.6972 37.0777 15.7814 33.2143 10.8464 33.2569C5.99994 33.2995 2.14963 37.2055 2.15946 42.0749C2.16929 46.964 6.12119 50.8635 11.0332 50.8274C15.8699 50.7947 19.7333 46.8657 19.7136 42.0094L19.7169 42.0061Z"
            fill="white" />
          <path class="draw-path" style="animation-delay:0.16s"
            d="M80.7454 42.0717C80.706 36.0586 85.5886 31.1105 91.6114 31.0614C97.713 31.0122 102.638 35.8948 102.645 41.9996C102.651 48.0454 97.7785 52.9476 91.7425 52.964C85.7327 52.9803 80.788 48.0814 80.7454 42.0684V42.0717ZM100.505 42.0258C100.508 37.1433 96.5792 33.2176 91.6934 33.2208C86.8305 33.2274 82.8688 37.2055 82.895 42.0553C82.9179 46.8362 86.8796 50.7914 91.6639 50.8078C96.5267 50.8274 100.502 46.8755 100.505 42.0225V42.0258Z"
            fill="white" />
          <path class="draw-path" style="animation-delay:0.24s"
            d="M66.1173 10.7383C66.1271 16.676 61.2741 21.529 55.3397 21.5192C49.4413 21.5093 44.6636 16.7349 44.6243 10.8137C44.5817 4.81699 49.3201 0.0327691 55.3265 0.0065542C61.3035 -0.0196607 66.1107 4.75801 66.1205 10.735L66.1173 10.7383ZM55.2905 19.3433C60.0354 19.3663 63.9119 15.5618 63.9578 10.8399C64.007 6.05565 60.1435 2.14307 55.3626 2.13979C50.6439 2.13652 46.7575 5.99011 46.7313 10.7022C46.7051 15.3882 50.598 19.3171 55.2872 19.3401L55.2905 19.3433Z"
            fill="white" />
          <path class="draw-path" style="animation-delay:0.32s"
            d="M49.5987 0.829049C48.5337 1.72363 47.6817 2.36262 46.194 2.21844C42.6616 1.87437 39.8664 3.40466 38.1133 6.48164C36.3864 9.50946 36.4945 12.6487 38.4443 15.5389C40.4235 18.475 43.3235 19.7267 46.8298 19.2286C48.1929 19.0353 48.5894 20.1199 49.5528 20.5722C45.85 22.5481 40.4628 21.2668 37.4415 17.7999C34.1909 14.0709 33.9156 8.45431 36.7894 4.50569C39.7485 0.442379 44.9816 -1.11085 49.602 0.829049H49.5987Z"
            fill="white" />
          <path class="draw-path" style="animation-delay:0.4s"
            d="M63.8957 31.0385V33.234H59.7701C59.734 33.7353 59.6849 34.0892 59.6816 34.4431C59.6751 37.389 59.6619 40.3349 59.6816 43.2808C59.7111 47.603 62.8962 50.7619 67.2315 50.7914C67.7984 50.7947 68.3653 50.7914 69.0174 50.7914V52.7608C63.4828 54.042 57.7483 49.7723 57.5582 44.0214C57.3747 38.4638 57.5156 32.8932 57.5189 27.3258C57.5189 27.2111 57.5844 27.0964 57.6368 26.9227H59.6554V31.0352H63.8957V31.0385Z"
            fill="white" />
          <path class="draw-path" style="animation-delay:0.48s"
            d="M69.2827 26.9194H71.3537V31.045H75.5285V33.2208H71.4553C71.4225 33.8041 71.3767 34.2367 71.3734 34.6692C71.3668 37.412 71.3636 40.1547 71.3734 42.9007C71.3898 47.7668 74.4209 50.7848 79.2805 50.7947C79.7228 50.7947 80.1685 50.7947 80.7157 50.7947C80.7419 51.2796 80.7518 51.6761 80.7845 52.0694C80.8337 52.6756 80.6109 52.9148 79.9555 52.9607C73.831 53.3932 69.2402 49.1726 69.2205 43.0351C69.2074 38.0804 69.2172 33.1258 69.2205 28.1712C69.2205 27.7714 69.2598 27.3749 69.2827 26.9194Z"
            fill="white" />
          <path class="draw-path" style="animation-delay:0.56s"
            d="M34.7806 31.104V33.2766C34.2858 33.2766 33.814 33.2766 33.3454 33.2766C28.3285 33.2962 25.3695 36.2749 25.3662 41.3278C25.3662 44.6833 25.376 48.0356 25.3826 51.3911C25.3826 51.8728 25.3826 52.3512 25.3826 52.9017H23.4066C23.3608 52.7444 23.2788 52.5937 23.2788 52.4462C23.2788 48.2748 23.1838 44.1 23.3116 39.9319C23.4558 35.2885 27.3225 31.435 31.9527 31.1171C32.844 31.0548 33.7419 31.1073 34.7839 31.1073L34.7806 31.104Z"
            fill="white" />
          <path class="draw-path" style="animation-delay:0.64s"
            d="M51.247 4.14523C52.8789 2.89019 53.1738 2.92296 54.2748 4.44998C56.9815 8.20527 57.0012 13.1795 54.3272 16.9578C53.2066 18.5405 53.0329 18.57 51.2339 17.3969C55.0908 13.0321 55.2317 8.62143 51.247 4.14196V4.14523Z"
            fill="white" />
        </svg>
      </div>

      <!-- Wordmark — letter spacing reveal -->
      <div class="wordmark mt-8" :class="{ 'wordmark--in': phase >= 2 }">
        O R E T T O
      </div>

      <!-- Tagline -->
      <p class="tagline mt-3" :class="{ 'tagline--in': phase >= 2 }">
        Quiet luxury. Enduring form.
      </p>

    </div>

    <!-- Counter -->
    <div
      class="counter absolute bottom-6 right-5 md:bottom-10 md:right-10"
      :class="{ 'counter--in': phase >= 1 }"
    >
      {{ String(Math.round(progress)).padStart(3, '0') }}
    </div>

    <!-- Progress bar -->
    <div class="absolute bottom-0 left-0 right-0 h-px" style="background:rgba(255,255,255,0.06);">
      <div
        class="h-full"
        style="background:rgba(255,255,255,0.35);transition:width 0.06s linear;"
        :style="{ width: progress + '%' }"
      />
    </div>

  </div>
</template>

<script setup lang="ts">
const visible       = ref(true)
const exiting       = ref(false)
const phase         = ref(0)
const progress      = ref(0)
const preloaderDone = useState('preloaderDone', () => false)

// The intro plays once per visit (browser tab session). On later full page loads the
// inline head script marks <html> before first paint, so the server-rendered overlay never flashes.
const SEEN_KEY = 'oretto-intro-seen'
useHead({
  script: [{ key: 'oretto-intro-seen', innerHTML: `try{if(sessionStorage.getItem('${SEEN_KEY}'))document.documentElement.classList.add('intro-seen')}catch(e){}` }],
  style:  [{ key: 'oretto-intro-seen', innerHTML: 'html.intro-seen .preloader{display:none!important}' }],
})

function easeOutExpo(t: number) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
}

onMounted(() => {
  let seen = false
  try { seen = sessionStorage.getItem(SEEN_KEY) === '1' } catch {}
  if (seen) {
    visible.value = false
    preloaderDone.value = true
    return
  }

  setTimeout(() => { phase.value = 1 }, 80)
  setTimeout(() => { phase.value = 2 }, 900)

  const duration = window.innerWidth < 768 ? 1700 : 2600
  const start    = performance.now()

  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / duration)
    progress.value = easeOutExpo(t) * 100
    if (t < 1) {
      requestAnimationFrame(tick)
    } else {
      progress.value = 100
      setTimeout(() => {
        exiting.value = true
        preloaderDone.value = true          // signal fired as wipe starts
        try { sessionStorage.setItem(SEEN_KEY, '1') } catch {}
        setTimeout(() => { visible.value = false }, 1000)
      }, 450)
    }
  }

  requestAnimationFrame(tick)
})
</script>

<style scoped>
/* ── Logo paths — staggered scale+fade ── */
.draw-path {
  opacity: 0;
  transform-origin: center;
  transform: scale(0.88);
}
.logo-symbol--in .draw-path {
  animation: pathIn 0.7s cubic-bezier(0.16,1,0.3,1) forwards;
}
@keyframes pathIn {
  from { opacity:0; transform:scale(0.88); filter:blur(6px); }
  to   { opacity:1; transform:scale(1);    filter:blur(0);   }
}

/* ── Wordmark ── */
.wordmark {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 13px;
  font-weight: 400;
  letter-spacing: 0.55em;
  color: rgba(255,255,255,0);
  transform: translateY(6px);
  transition: color 0.8s ease, transform 0.8s cubic-bezier(0.16,1,0.3,1), letter-spacing 1s cubic-bezier(0.16,1,0.3,1);
}
.wordmark--in {
  color: rgba(255,255,255,0.7);
  transform: translateY(0);
  letter-spacing: 0.42em;
}

/* ── Tagline ── */
.tagline {
  font-family: 'Playfair Display', serif;
  font-style: italic;
  font-size: 13px;
  color: rgba(255,255,255,0);
  transform: translateY(5px);
  transition: color 0.9s ease 0.2s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.2s;
}
.tagline--in {
  color: rgba(255,255,255,0.25);
  transform: translateY(0);
}

/* ── Counter ── */
.counter {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 10px;
  letter-spacing: 0.12em;
  color: rgba(255,255,255,0.18);
  opacity: 0;
  transition: opacity 0.6s ease 0.5s;
}
.counter--in { opacity: 1; }

/* ── Exit — panel wipes upward ── */
.preloader--exit {
  animation: wipeUp 1s cubic-bezier(0.87, 0, 0.13, 1) forwards;
}
@keyframes wipeUp {
  0%   { clip-path: inset(0 0 0%   0); }
  100% { clip-path: inset(0 0 100% 0); }
}

/* mobile-type */
@media (max-width: 767px) {
  /* ── Counter ── */
.counter { font-size: 11px; }
}
</style>
