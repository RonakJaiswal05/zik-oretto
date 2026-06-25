<template>
  <NuxtLayout
    name="admin"
    title="New clothing piece"
    :breadcrumbs="[{ label: 'Clothing', to: '/admin/clothing' }, { label: 'New' }]"
  >
    <template #topbar-actions>
      <AdminButton variant="secondary" href="/admin/clothing">Cancel</AdminButton>
      <AdminButton icon-left="check" :loading="saving" @click="save">Create piece</AdminButton>
    </template>

    <ClothingForm ref="formRef" />
  </NuxtLayout>
</template>

<script setup lang="ts">
import ClothingForm from '~/components/admin/ClothingForm.vue'
definePageMeta({ middleware: 'auth' })

const { success, error: toastError } = useToast()
const formRef = ref<{ getData: () => Record<string, any> } | null>(null)
const saving  = ref(false)

async function save() {
  if (!formRef.value) return
  const data = formRef.value.getData()
  if (!data.name) { toastError('Product name is required'); return }
  if (!data.slug) { toastError('Slug is required'); return }

  saving.value = true
  try {
    const result = await $fetch<{ id: number }>('/api/admin/clothing', { method: 'POST', body: data })
    success('Piece created')
    await navigateTo(`/admin/clothing/${result.id}`)
  } catch (e: any) {
    toastError(e?.data?.message ?? 'Failed to create')
  } finally {
    saving.value = false
  }
}
</script>
