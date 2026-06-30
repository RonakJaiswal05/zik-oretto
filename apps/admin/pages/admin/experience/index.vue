<template>
  <NuxtLayout name="admin" title="Experience" :breadcrumbs="[{ label: 'Experience' }]">
    <template #topbar-actions>
      <AdminButton icon-left="plus" @click="navigateTo('/admin/experience/new')">New experience</AdminButton>
    </template>

    <!-- Page header editor toggle -->
    <div class="border border-border rounded-xl overflow-hidden mb-6">
      <button
        type="button"
        class="w-full flex items-center justify-between px-5 py-4 bg-surface hover:bg-neutral-50 transition-colors"
        @click="headerOpen = !headerOpen"
      >
        <div class="flex items-center gap-3">
          <p class="text-[10px] uppercase tracking-wider text-muted font-medium">Page header</p>
          <span class="text-xs text-muted">
            <em style="font-family:'Playfair Display',serif;font-style:italic;">{{ pageForm.headingMain }}{{ pageForm.headingItalic }}</em>
          </span>
        </div>
        <AdminIcon :name="headerOpen ? 'chevron-up' : 'chevron-down'" :size="14" class="text-muted" />
      </button>
      <div v-if="headerOpen" class="p-5 border-t border-border space-y-4">
        <div class="grid grid-cols-2 gap-4">
          <div>
            <AdminInput v-model="pageForm.headingMain" label="Heading — Instrument Sans" placeholder="e.g. Design felt, " />
            <p class="text-[10px] text-muted mt-1">Regular weight, displayed first</p>
          </div>
          <div>
            <AdminInput v-model="pageForm.headingItalic" label="Heading — Playfair Display" placeholder="e.g. not just seen." />
            <p class="text-[10px] text-muted mt-1">Italic serif, displayed inline after</p>
          </div>
        </div>
        <div>
          <label class="block text-xs font-medium text-ink mb-1.5">Description</label>
          <textarea
            v-model="pageForm.description"
            rows="3"
            class="w-full px-3 py-2.5 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ink/20 resize-none"
            placeholder="Subheading paragraph below the title…"
          />
        </div>
        <div class="flex justify-end">
          <AdminButton size="sm" :loading="savingHeader" @click="saveHeader">Save header</AdminButton>
        </div>
      </div>
    </div>

    <!-- List -->
    <div v-if="pending" class="space-y-3">
      <div v-for="i in 4" :key="i" class="h-20 bg-neutral-100 rounded-xl animate-pulse" />
    </div>

    <div v-else-if="!items.length" class="text-center py-20 text-muted text-sm">
      No experience entries yet.
      <button class="text-ink underline ml-1" @click="navigateTo('/admin/experience/new')">Create one</button>
    </div>

    <div v-else class="space-y-2">
      <div
        v-for="item in items"
        :key="item.id"
        class="flex items-center gap-4 border border-border rounded-xl px-4 py-3.5 bg-white hover:border-neutral-300 transition-colors cursor-pointer group"
        @click="navigateTo(`/admin/experience/${item.id}`)"
      >
        <!-- Thumbnail -->
        <div class="w-14 h-14 rounded-lg overflow-hidden bg-neutral-100 flex-shrink-0">
          <img v-if="item.image" :src="item.image" class="w-full h-full object-cover" />
          <div v-else class="w-full h-full flex items-center justify-center text-muted">
            <AdminIcon name="image" :size="18" />
          </div>
        </div>

        <div class="flex-1 min-w-0">
          <p class="text-[10px] uppercase tracking-wider text-muted mb-0.5">{{ item.category }}</p>
          <p class="text-sm font-medium text-ink truncate">{{ item.title }}</p>
          <p class="text-xs text-muted truncate">{{ item.subtitle }}</p>
        </div>

        <div class="flex items-center gap-2 text-xs text-muted">
          <span class="border border-border rounded-full px-2 py-0.5">{{ item.hotspots.length }} hotspot{{ item.hotspots.length !== 1 ? 's' : '' }}</span>
        </div>

        <button
          type="button"
          class="w-8 h-8 flex items-center justify-center rounded-lg border border-border text-muted hover:text-red-500 hover:border-red-300 transition-colors opacity-0 group-hover:opacity-100 ml-1"
          @click.stop="deleteItem(item.id, item.title)"
        >
          <AdminIcon name="trash" :size="14" />
        </button>

        <AdminIcon name="chevron-right" :size="14" class="text-muted flex-shrink-0" />
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

const { success, error: toastError } = useToast()
const { confirm } = useConfirm()
const headers = useRequestHeaders(['cookie'])

interface ExperienceItem {
  id:       number
  slug:     string
  title:    string
  category: string
  subtitle: string
  image:    string
  hotspots: any[]
}

const pending = ref(true)
const items   = ref<ExperienceItem[]>([])
const headerOpen    = ref(false)
const savingHeader  = ref(false)

const pageForm = ref({ headingMain: '', headingItalic: '', description: '' })

async function load() {
  pending.value = true
  try {
    const [list, page] = await Promise.all([
      $fetch<ExperienceItem[]>('/api/admin/experiences', { headers }),
      $fetch<any>('/api/admin/pages/experience', { headers }),
    ])
    items.value = list
    pageForm.value = {
      headingMain:   page.headingMain   ?? '',
      headingItalic: page.headingItalic ?? '',
      description:   page.description   ?? '',
    }
  } finally {
    pending.value = false
  }
}

await load()

async function saveHeader() {
  savingHeader.value = true
  try {
    await $fetch('/api/admin/pages/experience', { method: 'PUT', body: pageForm.value })
    success('Header saved')
    headerOpen.value = false
  } catch (e: any) {
    toastError(e?.data?.message ?? 'Failed to save')
  } finally {
    savingHeader.value = false
  }
}

async function deleteItem(id: number, title: string) {
  const ok = await confirm({
    title:        'Delete experience',
    message:      `"${title}" will be permanently removed. This cannot be undone.`,
    confirmLabel: 'Delete',
    danger:       true,
  })
  if (!ok) return
  try {
    await $fetch(`/api/admin/experiences/${id}`, { method: 'DELETE' })
    items.value = items.value.filter(i => i.id !== id)
    success('Deleted')
  } catch (e: any) {
    toastError(e?.data?.message ?? 'Failed to delete')
  }
}
</script>
