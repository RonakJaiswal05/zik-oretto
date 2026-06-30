interface ConfirmOptions {
  title?:       string
  message:      string
  confirmLabel?: string
  danger?:      boolean
}

const state = reactive({
  open:         false,
  title:        '',
  message:      '',
  confirmLabel: 'Confirm',
  danger:       true,
  resolve:      null as ((v: boolean) => void) | null,
})

export function useConfirm() {
  function confirm(opts: ConfirmOptions | string): Promise<boolean> {
    const o = typeof opts === 'string' ? { message: opts } : opts
    state.title        = o.title        ?? 'Are you sure?'
    state.message      = o.message
    state.confirmLabel = o.confirmLabel ?? 'Confirm'
    state.danger       = o.danger       ?? true
    state.open         = true
    return new Promise(res => { state.resolve = res })
  }

  function respond(value: boolean) {
    state.open = false
    state.resolve?.(value)
    state.resolve = null
  }

  return { confirm, respond, state }
}
