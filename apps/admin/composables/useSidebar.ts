const STORAGE_KEY = 'oretto_admin_sidebar'

export function useSidebar() {
  const collapsed = useState('sidebar_collapsed', () => false)
  const mobileOpen = useState('sidebar_mobile_open', () => false)

  function init() {
    if (import.meta.client) {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored !== null) collapsed.value = stored === '1'
    }
  }

  function toggle() {
    collapsed.value = !collapsed.value
    if (import.meta.client) {
      localStorage.setItem(STORAGE_KEY, collapsed.value ? '1' : '0')
    }
  }

  function openMobile() { mobileOpen.value = true }
  function closeMobile() { mobileOpen.value = false }

  return { collapsed, mobileOpen, init, toggle, openMobile, closeMobile }
}
