<template>
  <NuxtLayout
    name="admin"
    :title="product?.name ?? 'Loading…'"
    :breadcrumbs="[{ label: 'Furniture', to: '/admin/furniture' }, { label: product?.name ?? '…' }]"
  >
    <template #topbar-actions>
      <AdminBadge v-if="product" :variant="product.status === 'published' ? 'published' : 'draft'">
        {{ product.status }}
      </AdminBadge>
      <AdminButton
        v-if="product?.status === 'published' && product?.slug"
        variant="secondary"
        size="sm"
        icon-left="external"
        :href="`${useRuntimeConfig().public.storeUrl}/furniture-detail/${product.slug}`"
        target="_blank"
      >Preview</AdminButton>
      <AdminButton icon-left="check" :loading="saving" @click="save">Save changes</AdminButton>
    </template>

    <div v-if="pending && !product" class="space-y-4">
      <div v-for="i in 3" :key="i" class="h-16 bg-neutral-100 rounded-xl animate-pulse" />
    </div>
    <div v-else-if="!product" class="py-20 text-center">
      <p class="text-sm text-muted">Product not found.</p>
      <AdminButton class="mt-4" href="/admin/furniture" variant="secondary">Back to furniture</AdminButton>
    </div>
    <FurnitureForm v-else ref="formRef" :initial-data="product" :product-id="product.id" />
  </NuxtLayout>
</template>

<script setup lang="ts">
import FurnitureForm from '~/components/admin/FurnitureForm.vue'
definePageMeta({ middleware: 'auth' })

const route  = useRoute()
const { success, error: toastError } = useToast()

const headers = useRequestHeaders(['cookie'])
const { data: product, pending } = await useAsyncData(
  `furniture-${route.params.id}`,
  () => $fetch(`/api/admin/furniture/${route.params.id}`, { headers })
)

const formRef = ref<{ getData: () => Record<string, any> } | null>(null)
const saving  = ref(false)

async function save() {
  if (!formRef.value) return
  const data = formRef.value.getData()
  if (!data.name) { toastError('Product name is required'); return }
  if (!data.slug) { toastError('Slug is required'); return }

  saving.value = true
  try {
    await $fetch(`/api/admin/furniture/${route.params.id}`, { method: 'PUT', body: data })
    success('Changes saved')
    await refreshNuxtData(`furniture-${route.params.id}`)
  } catch (e: any) {
    toastError(e?.data?.message ?? 'Failed to save')
  } finally {
    saving.value = false
  }
}
</script>
