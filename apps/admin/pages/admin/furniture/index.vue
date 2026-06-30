<template>
  <NuxtLayout name="admin" title="Furniture" :breadcrumbs="[{ label: 'Products' }, { label: 'Furniture' }]">
    <template #topbar-actions>
      <AdminButton icon-left="plus" href="/admin/furniture/new">New piece</AdminButton>
    </template>

    <!-- Filters -->
    <div class="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
      <AdminInput v-model="search" placeholder="Search pieces…" icon-left="search" class="sm:w-64" />
      <div class="flex items-center gap-1 border border-border rounded-lg p-1 bg-white shrink-0">
        <button
          v-for="t in statusTabs"
          :key="t.key"
          type="button"
          :class="[
            'px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap',
            statusFilter === t.key ? 'bg-ink text-white' : 'text-muted hover:text-ink',
          ]"
          @click="statusFilter = t.key"
        >{{ t.label }}</button>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="pending" class="space-y-2">
      <div v-for="i in 5" :key="i" class="h-16 bg-neutral-100 rounded-xl animate-pulse" />
    </div>

    <!-- Empty -->
    <div v-else-if="rows.length === 0" class="flex flex-col items-center justify-center py-20 text-center">
      <div class="w-14 h-14 rounded-2xl bg-surface border border-border flex items-center justify-center mb-4">
        <AdminIcon name="sofa" :size="24" class="text-muted" />
      </div>
      <p class="text-sm font-medium text-ink mb-1">
        {{ search ? 'No pieces match your search' : 'No furniture pieces yet' }}
      </p>
      <p class="text-xs text-muted mb-5">Start building the collection.</p>
      <AdminButton size="sm" icon-left="plus" href="/admin/furniture/new">New piece</AdminButton>
    </div>

    <!-- Table -->
    <div v-else class="bg-white rounded-xl border border-border overflow-hidden">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-border">
            <th class="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted">Product</th>
            <th class="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted">Status</th>
            <th class="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted hidden md:table-cell">Category</th>
            <th class="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted hidden lg:table-cell">Material</th>
            <th class="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted hidden lg:table-cell">Updated</th>
            <th class="w-24" />
          </tr>
        </thead>
        <tbody class="divide-y divide-border">
          <tr v-for="p in rows" :key="p.id" class="group hover:bg-surface transition-colors">
            <td class="px-4 py-3.5">
              <div class="min-w-0">
                <p class="font-medium text-ink truncate">{{ p.name }}</p>
                <p v-if="p.collectionLabel" class="text-xs text-muted truncate">{{ p.collectionLabel }}</p>
              </div>
            </td>
            <td class="px-4 py-3.5">
              <AdminBadge :variant="p.status === 'published' ? 'published' : 'draft'">
                {{ p.status }}
              </AdminBadge>
            </td>
            <td class="px-4 py-3.5 text-muted hidden md:table-cell">{{ p.categoryName ?? '—' }}</td>
            <td class="px-4 py-3.5 text-muted hidden lg:table-cell">{{ p.material || '—' }}</td>
            <td class="px-4 py-3.5 text-muted text-xs hidden lg:table-cell">{{ formatDate(p.updatedAt) }}</td>
            <td class="px-4 py-3.5">
              <div class="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <AdminButton variant="ghost" size="xs" icon-left="edit" :href="`/admin/furniture/${p.id}`" />
                <AdminButton variant="ghost" size="xs" icon-left="trash" class="!text-red-500 hover:!bg-red-50" @click="confirmDelete(p)" />
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Delete modal -->
    <AdminModal v-model="deleteModalOpen" title="Delete piece" size="sm">
      <p class="text-sm text-muted">
        <strong class="text-ink">{{ deleteTarget?.name }}</strong> will be permanently deleted. This cannot be undone.
      </p>
      <template #footer>
        <AdminButton variant="secondary" @click="deleteModalOpen = false">Cancel</AdminButton>
        <AdminButton variant="danger" :loading="deleting" @click="doDelete">Delete</AdminButton>
      </template>
    </AdminModal>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

const { success, error: toastError } = useToast()

interface Row {
  id: number; slug: string; status: 'draft' | 'published'
  name: string; collectionLabel: string; material: string
  updatedAt: string; categoryId: number | null; categoryName: string | null
}

const search       = ref('')
const statusFilter = ref<'all' | 'draft' | 'published'>('all')

const statusTabs = [
  { key: 'all',       label: 'All' },
  { key: 'draft',     label: 'Draft' },
  { key: 'published', label: 'Published' },
]

const params = computed(() => ({
  search: search.value || undefined,
  status: statusFilter.value === 'all' ? undefined : statusFilter.value,
}))

const headers = useRequestHeaders(['cookie'])
const { data, pending, refresh } = await useAsyncData<Row[]>(
  'furniture-list',
  () => $fetch('/api/admin/furniture', { params: params.value, headers }),
  { default: () => [], watch: [params] }
)

const rows = computed(() => data.value ?? [])

function formatDate(s: string) {
  return new Date(s + 'Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

const deleteModalOpen = ref(false)
const deleteTarget    = ref<Row | null>(null)
const deleting        = ref(false)

function confirmDelete(p: Row) { deleteTarget.value = p; deleteModalOpen.value = true }

async function doDelete() {
  if (!deleteTarget.value) return
  deleting.value = true
  try {
    await $fetch(`/api/admin/furniture/${deleteTarget.value.id}`, { method: 'DELETE' })
    success(`"${deleteTarget.value.name}" deleted`)
    deleteModalOpen.value = false
    deleteTarget.value = null
    await refresh()
  } catch (e: any) {
    toastError(e?.data?.message ?? 'Failed to delete')
  } finally {
    deleting.value = false
  }
}
</script>
