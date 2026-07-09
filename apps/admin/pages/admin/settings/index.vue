<template>
  <NuxtLayout name="admin" title="Settings" :breadcrumbs="[{ label: 'System' }, { label: 'Settings' }]">
    <div class="max-w-2xl space-y-6">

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
