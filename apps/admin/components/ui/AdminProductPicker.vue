<template>
  <div class="relative" ref="rootEl">
    <!-- Trigger -->
    <button
      type="button"
      class="w-full flex items-center gap-2.5 h-10 px-3 border border-border rounded-lg bg-white text-sm text-left hover:border-neutral-300 focus:outline-none focus:ring-2 focus:ring-ink/20 transition-colors"
      @click="open = !open"
    >
      <template v-if="selected">
        <div class="w-6 h-6 rounded overflow-hidden bg-neutral-100 flex-shrink-0">
          <img v-if="selected.mainImage" :src="selected.mainImage" class="w-full h-full object-cover" />
        </div>
        <span class="flex-1 truncate text-ink">{{ selected.name }}</span>
      </template>
      <span v-else class="flex-1 text-muted">— select product —</span>
      <AdminIcon name="chevron-down" :size="14" class="text-muted flex-shrink-0" :class="{ 'rotate-180': open }" style="transition:transform .2s" />
    </button>

    <!-- Dropdown -->
    <Teleport to="body">
      <div
        v-if="open"
        class="fixed z-[9999] bg-white border border-border rounded-xl shadow-xl overflow-hidden"
        :style="dropdownStyle"
        @mousedown.stop
      >
        <!-- Search -->
        <div class="p-2 border-b border-border">
          <div class="flex items-center gap-2 px-2.5 py-1.5 bg-surface rounded-lg border border-border">
            <AdminIcon name="search" :size="13" class="text-muted flex-shrink-0" />
            <input
              ref="searchEl"
              v-model="query"
              type="text"
              placeholder="Search products…"
              class="flex-1 text-sm bg-transparent outline-none text-ink placeholder:text-muted"
            />
            <button v-if="query" type="button" @click.stop="query = ''">
              <AdminIcon name="x" :size="12" class="text-muted" />
            </button>
          </div>
        </div>

        <!-- List -->
        <div class="overflow-y-auto" style="max-height:280px;">
          <div v-if="!filtered.length" class="px-4 py-6 text-center text-xs text-muted">
            No products found
          </div>
          <button
            v-for="p in filtered"
            :key="p.id"
            type="button"
            class="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-surface transition-colors text-left"
            :class="{ 'bg-surface': modelValue === p.id }"
            @click="select(p)"
          >
            <div class="w-10 h-10 rounded-lg overflow-hidden bg-neutral-100 flex-shrink-0 border border-border">
              <img v-if="p.mainImage" :src="p.mainImage" class="w-full h-full object-cover" />
              <div v-else class="w-full h-full flex items-center justify-center">
                <AdminIcon name="image" :size="14" class="text-muted" />
              </div>
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm text-ink truncate">{{ p.name }}</p>
            </div>
            <AdminIcon v-if="modelValue === p.id" name="check" :size="14" class="text-ink flex-shrink-0" />
          </button>
        </div>

        <!-- Clear -->
        <div v-if="modelValue" class="border-t border-border p-2">
          <button
            type="button"
            class="w-full text-xs text-muted hover:text-red-500 py-1.5 transition-colors"
            @click="select(null)"
          >Remove product</button>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
export interface PickerProduct {
  id:        number
  name:      string
  mainImage: string | null
}

const props = defineProps<{
  modelValue?: number
  products:    PickerProduct[]
}>()
const emit = defineEmits<{ 'update:modelValue': [v: number | undefined] }>()

const open     = ref(false)
const query    = ref('')
const rootEl   = ref<HTMLElement | null>(null)
const searchEl = ref<HTMLInputElement | null>(null)
const dropdownStyle = ref('')

const selected  = computed(() => props.products.find(p => p.id === props.modelValue))
const filtered  = computed(() => {
  const q = query.value.toLowerCase().trim()
  return q ? props.products.filter(p => p.name.toLowerCase().includes(q)) : props.products
})

watch(open, async (val) => {
  if (val) {
    query.value = ''
    await nextTick()
    searchEl.value?.focus()
    positionDropdown()
  }
})

function positionDropdown() {
  const el = rootEl.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  const spaceBelow = window.innerHeight - rect.bottom
  const width = Math.max(rect.width, 280)
  dropdownStyle.value = [
    `left:${rect.left}px`,
    spaceBelow > 320 ? `top:${rect.bottom + 4}px` : `bottom:${window.innerHeight - rect.top + 4}px`,
    `width:${width}px`,
  ].join(';')
}

function select(p: PickerProduct | null) {
  emit('update:modelValue', p?.id)
  open.value = false
}

function onOutsideClick(e: MouseEvent) {
  if (!rootEl.value?.contains(e.target as Node)) open.value = false
}

onMounted(() => document.addEventListener('mousedown', onOutsideClick))
onUnmounted(() => document.removeEventListener('mousedown', onOutsideClick))
</script>
