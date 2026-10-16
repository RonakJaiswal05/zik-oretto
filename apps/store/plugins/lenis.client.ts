import Lenis from 'lenis'

export default defineNuxtPlugin(() => {
  // Native scrolling on touch devices: smoother, keeps the browser toolbar behaviour, no per-frame JS
  if (window.matchMedia('(pointer: coarse)').matches) return

  const lenis = new Lenis({
    duration: 1.4,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.5,
  })

  function raf(time: number) {
    lenis.raf(time)
    requestAnimationFrame(raf)
  }

  requestAnimationFrame(raf)
  ;(window as any).__lenis = lenis
})
