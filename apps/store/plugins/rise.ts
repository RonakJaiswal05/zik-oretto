// v-rise — minimal heading scroll-reveal (SSR-safe)
// Usage: <h2 v-rise> or <h2 v-rise="{ delay: 200 }">

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('rise', {
    // SSR: return empty props so the server renders the element without styles
    getSSRProps() {
      return {}
    },
    // Client: set initial hidden state immediately on mount
    mounted(el, binding) {
      const delay = binding.value?.delay ?? 0
      el.style.opacity = '0'
      el.style.transform = 'translateY(22px)'
      el.style.transition = `opacity 0.75s ease ${delay}ms, transform 0.75s cubic-bezier(0.16,1,0.3,1) ${delay}ms`
      el.style.willChange = 'opacity, transform'

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            el.style.opacity = '1'
            el.style.transform = 'translateY(0)'
            observer.disconnect()
          }
        },
        { threshold: 0.2 }
      )
      observer.observe(el)
    },
  })
})
