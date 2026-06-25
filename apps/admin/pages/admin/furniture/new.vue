<template>
  <NuxtLayout
    name="admin"
    title="New furniture piece"
    :breadcrumbs="[{ label: 'Furniture', to: '/admin/furniture' }, { label: 'New' }]"
  >
    <template #topbar-actions>
      <AdminButton variant="secondary" href="/admin/furniture">Cancel</AdminButton>
      <AdminButton icon-left="check" :loading="saving" @click="save">Create piece</AdminButton>
    </template>

    <FurnitureForm ref="formRef" />
  </NuxtLayout>
</template>

<script setup lang="ts">
import FurnitureForm from '~/components/admin/FurnitureForm.vue'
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
    const result = await $fetch<{ id: number }>('/api/admin/furniture', { method: 'POST', body: data })
    success('Piece created')
    await navigateTo(`/admin/furniture/${result.id}`)
  } catch (e: any) {
    toastError(e?.data?.message ?? 'Failed to create')
  } finally {
    saving.value = false
  }
}
</script>
