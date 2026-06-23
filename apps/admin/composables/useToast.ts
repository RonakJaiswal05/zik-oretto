export interface Toast {
  id: string
  type: 'success' | 'error' | 'info'
  message: string
}

const toasts = ref<Toast[]>([])

export function useToast() {
  function add(message: string, type: Toast['type'] = 'info', duration = 3500) {
    const id = Math.random().toString(36).slice(2)
    toasts.value.push({ id, type, message })
    setTimeout(() => remove(id), duration)
  }

  function remove(id: string) {
    const idx = toasts.value.findIndex(t => t.id === id)
    if (idx !== -1) toasts.value.splice(idx, 1)
  }

  const success = (msg: string) => add(msg, 'success')
  const error   = (msg: string) => add(msg, 'error', 5000)
  const info    = (msg: string) => add(msg, 'info')

  return { toasts: readonly(toasts), success, error, info, remove }
}
