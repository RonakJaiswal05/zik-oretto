// wa.me link for the WhatsApp number set in the admin (Settings → Contact).
// Empty until a number is saved, so WhatsApp buttons stay hidden until then.
export async function useWhatsappHref() {
  const { data } = await useAsyncData('site-contact', () =>
    $fetch<{ email: string; phone: string; whatsapp: string; address: string; addressHours: string }>('/api/settings/contact')
  )
  return computed(() => {
    const digits = (data.value?.whatsapp ?? '').replace(/\D/g, '')
    return digits ? `https://wa.me/${digits}` : ''
  })
}
