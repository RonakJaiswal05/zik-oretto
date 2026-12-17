// Contact details set in the admin (Settings → Contact), shared by every page that shows them.
export interface SiteContact {
  email:        string
  phone:        string
  whatsapp:     string
  address:      string
  addressHours: string
}

export async function useSiteContact() {
  const { data } = await useAsyncData('site-contact', () => $fetch<SiteContact>('/api/settings/contact'))
  return data
}

// wa.me link for the WhatsApp number set in the admin.
// Empty until a number is saved, so WhatsApp buttons stay hidden until then.
export async function useWhatsappHref() {
  const data = await useSiteContact()
  return computed(() => {
    const digits = (data.value?.whatsapp ?? '').replace(/\D/g, '')
    return digits ? `https://wa.me/${digits}` : ''
  })
}
