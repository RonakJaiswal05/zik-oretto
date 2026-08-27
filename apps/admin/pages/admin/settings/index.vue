<template>
  <NuxtLayout name="admin" title="Settings" :breadcrumbs="[{ label: 'System' }, { label: 'Settings' }]">
    <div class="max-w-2xl space-y-6">

      <!-- Contact Info -->
      <div class="border border-border rounded-xl overflow-hidden">
        <div class="px-5 py-4 bg-surface border-b border-border">
          <p class="text-[10px] uppercase tracking-wider text-muted font-medium">Contact information</p>
        </div>
        <div class="p-5 space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AdminInput v-model="contact.email" label="Email address" placeholder="hello@oretto.com" type="email" />
            <AdminInput v-model="contact.phone" label="Phone number" placeholder="+1 (555) 123-4567" />
          </div>
          <AdminInput v-model="contact.whatsapp" label="WhatsApp number" placeholder="+15551234567 (digits only, no spaces)" hint="Used for wa.me/ link — include country code, no spaces or dashes" />
          <AdminInput v-model="contact.address" label="Store address" placeholder="14 Maison Row, Scarborough" />
          <AdminInput v-model="contact.addressHours" label="Opening hours" placeholder="Mon–Sat · 10AM–7PM" />
          <AdminButton icon-left="check" :loading="savingContact" @click="saveContact">Save contact info</AdminButton>
        </div>
      </div>

      <!-- Change password -->
      <div class="border border-border rounded-xl overflow-hidden">
        <div class="px-5 py-4 bg-surface border-b border-border">
          <p class="text-[10px] uppercase tracking-wider text-muted font-medium">Change password</p>
        </div>
        <div class="p-5 space-y-4">
          <AdminInput v-model="currentPassword" type="password" label="Current password" placeholder="••••••••" />
          <AdminInput v-model="newPassword" type="password" label="New password" placeholder="Min. 8 characters" />
          <AdminInput v-model="confirmPassword" type="password" label="Confirm new password" placeholder="••••••••" />
          <p v-if="passwordError" class="text-xs text-red-600">{{ passwordError }}</p>
          <AdminButton icon-left="check" :loading="saving" @click="changePassword">Update password</AdminButton>
        </div>
      </div>

    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

const { success, error: toastError } = useToast()

// ── Contact info ──────────────────────────────────────────────────────────────
const contact = reactive({ email: '', phone: '', whatsapp: '', address: '', addressHours: '' })
const savingContact = ref(false)

const { data: contactData } = await useAsyncData('contact-settings', () =>
  $fetch<{ email: string; phone: string; whatsapp: string; address: string; addressHours: string }>(
    '/api/admin/settings/contact'
  )
)
watch(contactData, (d) => { if (d) Object.assign(contact, d) }, { immediate: true })

async function saveContact() {
  savingContact.value = true
  try {
    await $fetch('/api/admin/settings/contact', { method: 'PUT', body: { ...contact } })
    success('Contact info saved')
  } catch {
    toastError('Failed to save contact info')
  } finally {
    savingContact.value = false
  }
}

// ── Change password ───────────────────────────────────────────────────────────
const currentPassword = ref('')
const newPassword     = ref('')
const confirmPassword = ref('')
const saving          = ref(false)
const passwordError   = ref('')

async function changePassword() {
  passwordError.value = ''
  if (newPassword.value.length < 8) {
    passwordError.value = 'New password must be at least 8 characters'
    return
  }
  if (newPassword.value !== confirmPassword.value) {
    passwordError.value = 'Passwords do not match'
    return
  }
  saving.value = true
  try {
    await $fetch('/api/admin/auth/change-password', {
      method: 'POST',
      body: { currentPassword: currentPassword.value, newPassword: newPassword.value },
    })
    success('Password updated')
    currentPassword.value = ''
    newPassword.value = ''
    confirmPassword.value = ''
  } catch (e: any) {
    toastError(e?.data?.message ?? 'Failed to update password')
  } finally {
    saving.value = false
  }
}
</script>
