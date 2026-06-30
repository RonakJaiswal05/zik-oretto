<template>
  <NuxtLayout name="admin" title="Categories" :breadcrumbs="[{ label: 'Library' }, { label: 'Categories' }]">
    <template #topbar-actions>
      <AdminButton icon-left="plus" @click="openCreate">New category</AdminButton>
    </template>

    <!-- Tabs -->
    <div class="flex items-center gap-1 border-b border-border mb-6">
      <button
        v-for="t in tabs"
        :key="t.key"
        type="button"
        :class="[
          'px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap',
          activeTab === t.key
            ? 'border-ink text-ink'
            : 'border-transparent text-muted hover:text-ink',
        ]"
        @click="activeTab = t.key"
      >
        {{ t.label }}
        <span
          v-if="countFor(t.key) > 0"
          :class="[
            'ml-1.5 inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-semibold',
            activeTab === t.key ? 'bg-ink text-white' : 'bg-neutral-100 text-muted',
          ]"
        >{{ countFor(t.key) }}</span>
      </button>
    </div>

    <!-- Loading skeleton -->
    <div v-if="pending" class="space-y-2">
      <div v-for="i in 4" :key="i" class="h-14 bg-neutral-100 rounded-xl animate-pulse" />
    </div>

    <!-- Empty state -->
    <div
      v-else-if="filtered.length === 0"
      class="flex flex-col items-center justify-center py-20 text-center"
    >
      <div class="w-14 h-14 rounded-2xl bg-surface border border-border flex items-center justify-center mb-4">
        <AdminIcon name="tag" :size="24" class="text-muted" />
      </div>
      <p class="text-sm font-medium text-ink mb-1">No categories yet</p>
      <p class="text-xs text-muted mb-5">
        {{ activeTab === 'all' ? 'Create your first category to organise products.' : `No ${activeTab} categories yet.` }}
      </p>
      <AdminButton size="sm" icon-left="plus" @click="openCreate">New category</AdminButton>
    </div>

    <!-- Table -->
    <div v-else class="bg-white rounded-xl border border-border overflow-hidden">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-border">
            <th class="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted">Name</th>
            <th class="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted hidden sm:table-cell">Slug</th>
            <th class="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted hidden md:table-cell">Type</th>
            <th class="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted hidden lg:table-cell">Order</th>
            <th class="w-20" />
          </tr>
        </thead>
        <tbody class="divide-y divide-border">
          <tr
            v-for="cat in filtered"
            :key="cat.id"
            class="group hover:bg-surface transition-colors"
          >
            <td class="px-4 py-3.5">
              <p class="font-medium text-ink">{{ cat.name }}</p>
              <p v-if="cat.description" class="text-xs text-muted mt-0.5 truncate max-w-xs">{{ cat.description }}</p>
            </td>
            <td class="px-4 py-3.5 hidden sm:table-cell">
              <code class="text-xs bg-surface px-1.5 py-0.5 rounded text-muted font-mono">{{ cat.slug }}</code>
            </td>
            <td class="px-4 py-3.5 hidden md:table-cell">
              <AdminBadge :variant="cat.type === 'clothing' ? 'info' : 'warning'">
                {{ cat.type === 'clothing' ? 'Clothing' : 'Furniture' }}
              </AdminBadge>
            </td>
            <td class="px-4 py-3.5 text-muted hidden lg:table-cell">{{ cat.displayOrder }}</td>
            <td class="px-4 py-3.5">
              <div class="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <AdminButton variant="ghost" size="xs" icon-left="edit" @click="openEdit(cat)" />
                <AdminButton variant="ghost" size="xs" icon-left="trash" class="!text-red-500 hover:!bg-red-50" @click="confirmDelete(cat)" />
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Create / Edit modal -->
    <AdminModal
      v-model="modalOpen"
      :title="editing ? 'Edit category' : 'New category'"
      :description="editing ? `Editing ${editing.name}` : 'Add a new category to organise products.'"
      size="sm"
    >
      <form id="cat-form" class="space-y-4" @submit.prevent="submit">
        <AdminInput
          v-model="form.name"
          label="Name"
          id="cat-name"
          placeholder="e.g. Knitwear"
          required
          @input="onNameInput"
        />
        <AdminInput
          v-model="form.slug"
          label="Slug"
          id="cat-slug"
          placeholder="knitwear"
          required
          :hint="'URL-safe identifier — auto-generated from name'"
          @input="slugTouched = true"
        />
        <AdminSelect
          v-model="form.type"
          label="Type"
          id="cat-type"
          placeholder="Select type"
          required
        >
          <option value="clothing">Clothing</option>
          <option value="furniture">Furniture</option>
        </AdminSelect>
        <AdminInput
          v-model="form.description"
          label="Description"
          id="cat-desc"
          placeholder="Optional short description"
          multiline
          :rows="2"
        />
        <AdminInput
          v-model="form.displayOrder"
          label="Display order"
          id="cat-order"
          type="number"
          placeholder="0"
          hint="Lower numbers appear first"
        />
        <p v-if="formError" class="text-xs text-red-600">{{ formError }}</p>
      </form>

      <template #footer>
        <AdminButton variant="secondary" @click="modalOpen = false">Cancel</AdminButton>
        <AdminButton type="submit" form="cat-form" :loading="saving">
          {{ editing ? 'Save changes' : 'Create category' }}
        </AdminButton>
      </template>
    </AdminModal>

    <!-- Delete confirmation modal -->
    <AdminModal
      v-model="deleteModalOpen"
      title="Delete category"
      :description="`'${deleteTarget?.name}' will be permanently removed.`"
      size="sm"
    >
      <p class="text-sm text-muted">This action cannot be undone. Products in this category will lose their category assignment.</p>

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

// ─── Data ────────────────────────────────────────────────────────────────────

interface Category {
  id: number
  name: string
  slug: string
  type: 'clothing' | 'furniture'
  description: string | null
  displayOrder: number
  createdAt: string
}

const headers = useRequestHeaders(['cookie'])
const { data: allCategories, pending, refresh } = await useAsyncData<Category[]>(
  'categories',
  () => $fetch('/api/admin/categories', { headers }),
  { default: () => [] }
)

// ─── Tabs ─────────────────────────────────────────────────────────────────────

const tabs = [
  { key: 'all',       label: 'All' },
  { key: 'clothing',  label: 'Clothing' },
  { key: 'furniture', label: 'Furniture' },
]
const activeTab = ref<'all' | 'clothing' | 'furniture'>('all')

const filtered = computed(() =>
  (allCategories.value ?? []).filter(c =>
    activeTab.value === 'all' || c.type === activeTab.value
  )
)

function countFor(tab: string) {
  if (tab === 'all') return allCategories.value?.length ?? 0
  return (allCategories.value ?? []).filter(c => c.type === tab).length
}

// ─── Create / Edit ────────────────────────────────────────────────────────────

const modalOpen  = ref(false)
const editing    = ref<Category | null>(null)
const saving     = ref(false)
const formError  = ref('')
const slugTouched = ref(false)

const blankForm = () => ({ name: '', slug: '', type: 'clothing' as 'clothing' | 'furniture', description: '', displayOrder: '0' })
const form = reactive(blankForm())

function slugify(s: string) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}

function onNameInput() {
  if (!slugTouched.value) form.slug = slugify(form.name)
}

function openCreate() {
  editing.value   = null
  slugTouched.value = false
  Object.assign(form, blankForm())
  formError.value  = ''
  modalOpen.value  = true
}

function openEdit(cat: Category) {
  editing.value = cat
  slugTouched.value = true
  Object.assign(form, {
    name:         cat.name,
    slug:         cat.slug,
    type:         cat.type,
    description:  cat.description ?? '',
    displayOrder: String(cat.displayOrder),
  })
  formError.value = ''
  modalOpen.value = true
}

async function submit() {
  formError.value = ''
  saving.value = true
  try {
    const payload = {
      name:         form.name,
      slug:         form.slug,
      type:         form.type,
      description:  form.description || null,
      displayOrder: Number(form.displayOrder) || 0,
    }
    if (editing.value) {
      await $fetch(`/api/admin/categories/${editing.value.id}`, { method: 'PUT', body: payload })
      success('Category updated')
    } else {
      await $fetch('/api/admin/categories', { method: 'POST', body: payload })
      success('Category created')
    }
    modalOpen.value = false
    await refresh()
  } catch (e: any) {
    formError.value = e?.data?.message ?? 'Something went wrong'
  } finally {
    saving.value = false
  }
}

// ─── Delete ───────────────────────────────────────────────────────────────────

const deleteModalOpen = ref(false)
const deleteTarget    = ref<Category | null>(null)
const deleting        = ref(false)

function confirmDelete(cat: Category) {
  deleteTarget.value = cat
  deleteModalOpen.value = true
}

async function doDelete() {
  if (!deleteTarget.value) return
  deleting.value = true
  try {
    await $fetch(`/api/admin/categories/${deleteTarget.value.id}`, { method: 'DELETE' })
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
