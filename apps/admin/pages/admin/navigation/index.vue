<template>
  <NuxtLayout name="admin" title="Navigation" :breadcrumbs="[{ label: 'Library' }, { label: 'Navigation' }]">
    <template #topbar-actions>
      <AdminButton icon-left="check" :loading="saving" @click="save">Save changes</AdminButton>
    </template>

    <!-- Menu tabs -->
    <div class="flex items-center gap-1 border-b border-border mb-7">
      <button
        v-for="t in menuTabs"
        :key="t.key"
        type="button"
        :class="[
          'px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap',
          activeMenu === t.key
            ? 'border-ink text-ink'
            : 'border-transparent text-muted hover:text-ink',
        ]"
        @click="switchMenu(t.key)"
      >
        {{ t.label }}
      </button>
    </div>

    <div v-if="pending" class="space-y-4">
      <div v-for="i in 6" :key="i" class="h-14 bg-neutral-100 rounded-xl animate-pulse" />
    </div>

    <template v-else-if="form">
      <!-- Section columns -->
      <div class="space-y-5">
        <div
          v-for="(section, si) in form.sections"
          :key="si"
          class="border border-border rounded-xl overflow-hidden"
        >
          <!-- Column heading -->
          <div class="flex items-center gap-3 px-5 py-4 bg-surface border-b border-border">
            <p class="text-[10px] uppercase tracking-wider text-muted font-medium w-20 shrink-0">Column {{ si + 1 }}</p>
            <AdminInput v-model="section.label" placeholder="e.g. Men" class="flex-1" />
            <button
              type="button"
              class="shrink-0 h-8 px-3 rounded-lg border border-border text-xs text-muted hover:text-red-500 hover:border-red-300 transition-colors"
              @click="removeSection(si)"
            >
              Remove
            </button>
          </div>

          <!-- Links -->
          <div class="p-5 space-y-2">
            <!-- Header row -->
            <div class="flex items-center gap-2 mb-1">
              <p class="text-[10px] uppercase tracking-wider text-muted font-medium flex-[2] pl-1">Link label</p>
              <p class="text-[10px] uppercase tracking-wider text-muted font-medium flex-[3] pl-1">Category</p>
              <div class="w-8 shrink-0" />
            </div>

            <div
              v-for="(item, ii) in section.items"
              :key="ii"
              class="flex items-center gap-2"
            >
              <AdminInput v-model="item.label" placeholder="e.g. Jackets" class="flex-[2]" />

              <!-- Category picker -->
              <div class="flex-[3] relative">
                <select
                  :value="item.href"
                  class="w-full h-[38px] px-3 pr-8 text-sm border border-border rounded-xl bg-white text-ink appearance-none focus:outline-none focus:ring-2 focus:ring-ink/10 focus:border-ink/30 transition-colors"
                  :class="!item.href || item.href === '#' ? 'text-muted' : 'text-ink'"
                  @change="item.href = ($event.target as HTMLSelectElement).value"
                >
                  <option value="#">— No link —</option>
                  <optgroup v-if="currentCategories.length" label="Categories">
                    <option
                      v-for="cat in currentCategories"
                      :key="cat.id"
                      :value="`/${activeMenu}-collections?category=${cat.slug}`"
                    >
                      {{ cat.name }}
                    </option>
                  </optgroup>
                  <option v-if="!currentCategories.length" disabled>No categories yet — add some in Categories</option>
                </select>
                <!-- Chevron -->
                <svg class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" width="10" height="6" viewBox="0 0 10 6" fill="none">
                  <path d="M1 1l4 4 4-4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>

              <button
                type="button"
                class="shrink-0 w-8 h-8 flex items-center justify-center rounded-lg border border-border text-muted hover:text-red-500 hover:border-red-300 transition-colors"
                title="Remove link"
                @click="removeItem(si, ii)"
              >
                <AdminIcon name="x" :size="12" />
              </button>
            </div>

            <button
              type="button"
              class="mt-1 flex items-center gap-1.5 text-xs text-muted hover:text-ink transition-colors py-1"
              @click="addItem(si)"
            >
              <AdminIcon name="plus" :size="13" /> Add link
            </button>
          </div>
        </div>

        <!-- Add column -->
        <button
          type="button"
          class="flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors border border-dashed border-border rounded-xl px-4 py-3.5 w-full justify-center"
          @click="addSection"
        >
          <AdminIcon name="plus" :size="15" /> Add column
        </button>
      </div>

      <!-- Featured panel -->
      <div class="mt-8 border border-border rounded-xl overflow-hidden">
        <div class="px-5 py-4 bg-surface border-b border-border">
          <p class="text-[10px] uppercase tracking-wider text-muted font-medium">Featured panel</p>
          <p class="text-xs text-muted mt-0.5">Shown on the right side of the mega menu</p>
        </div>
        <div class="p-5 space-y-4">
          <AdminImageField
            v-model="form.featuredImage"
            label="Image"
            hint="Portrait ratio recommended (e.g. 400×600px)"
          />
          <div class="grid grid-cols-2 gap-4">
            <AdminInput v-model="form.featuredTag" label="Tag label" placeholder="e.g. New Season" />
            <AdminInput v-model="form.featuredTitle" label="Title" placeholder="e.g. The Spring Edit" />
          </div>
          <AdminInput v-model="form.featuredHref" label="Link URL" placeholder="e.g. /clothing-collections" />
        </div>
      </div>
    </template>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

interface Category  { id: number; name: string; slug: string; type: string }
interface NavItem    { label: string; href: string }
interface NavSection { label: string; items: NavItem[] }
interface NavData {
  sections:      NavSection[]
  featuredImage: string | null
  featuredTag:   string | null
  featuredTitle: string | null
  featuredHref:  string | null
}
interface NavForm {
  sections:      NavSection[]
  featuredImage: string
  featuredTag:   string
  featuredTitle: string
  featuredHref:  string
}

const { success, error: toastError } = useToast()
const headers = useRequestHeaders(['cookie'])

const menuTabs  = [
  { key: 'clothing',  label: 'Clothing'  },
  { key: 'furniture', label: 'Furniture' },
]
const activeMenu = ref('clothing')
const saving     = ref(false)
const form       = ref<NavForm | null>(null)

// Load nav data
const { data: rawNav, pending, refresh } = await useAsyncData<NavData>(
  () => `nav-admin-${activeMenu.value}`,
  () => $fetch<NavData>(`/api/admin/nav/${activeMenu.value}`, { headers }),
)

// Load all categories once
const { data: allCategories } = await useAsyncData<Category[]>(
  'nav-categories',
  () => $fetch<Category[]>('/api/admin/categories', { headers }),
  { default: () => [] },
)

const currentCategories = computed(() =>
  (allCategories.value ?? []).filter(c => c.type === activeMenu.value)
)

watch(rawNav, (data) => {
  if (!data) return
  form.value = {
    sections:      data.sections ? JSON.parse(JSON.stringify(data.sections)) : [],
    featuredImage: data.featuredImage ?? '',
    featuredTag:   data.featuredTag   ?? '',
    featuredTitle: data.featuredTitle ?? '',
    featuredHref:  data.featuredHref  ?? '',
  }
}, { immediate: true })

async function switchMenu(key: string) {
  activeMenu.value = key
  await refresh()
}

function addSection() {
  form.value?.sections.push({ label: '', items: [] })
}
function removeSection(si: number) {
  form.value?.sections.splice(si, 1)
}
function addItem(si: number) {
  form.value?.sections[si].items.push({ label: '', href: '#' })
}
function removeItem(si: number, ii: number) {
  form.value?.sections[si].items.splice(ii, 1)
}

async function save() {
  if (!form.value) return
  saving.value = true
  try {
    await $fetch(`/api/admin/nav/${activeMenu.value}`, { method: 'PUT', body: form.value })
    success('Navigation saved')
  } catch (e: any) {
    toastError(e?.data?.message ?? 'Failed to save')
  } finally {
    saving.value = false
  }
}
</script>
