export default defineNuxtRouteMiddleware(async (to) => {
  if (to.path === '/admin/login') return

  try {
    const headers = import.meta.server ? useRequestHeaders(['cookie']) : {}
    await $fetch('/api/admin/auth/me', { headers })
  } catch {
    return navigateTo('/admin/login')
  }
})
