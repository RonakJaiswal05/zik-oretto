// Shared open/close state for the "Book Consultation" modal, so any component
// (CTA sections across furniture/clothing pages) can open the same global modal.
export function useConsultationModal() {
  const isOpen = useState('consultation-modal-open', () => false)
  const context = useState<string>('consultation-modal-context', () => '')

  function open(ctx = 'Consultation') {
    context.value = ctx
    isOpen.value = true
  }
  function close() {
    isOpen.value = false
  }

  return { isOpen, context, open, close }
}
