<template>
  <div>
    <!-- Tab bar -->
    <div class="flex items-center gap-1 border-b border-border overflow-x-auto pb-0 scrollbar-none">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        type="button"
        :class="[
          'flex items-center gap-2 px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-colors -mb-px',
          modelValue === tab.key
            ? 'border-ink text-ink'
            : 'border-transparent text-muted hover:text-ink hover:border-neutral-300',
        ]"
        @click="$emit('update:modelValue', tab.key)"
      >
        <AdminIcon v-if="tab.icon" :name="tab.icon" :size="15" />
        {{ tab.label }}
        <AdminBadge v-if="tab.badge" variant="info" class="!py-0 !px-1.5">{{ tab.badge }}</AdminBadge>
      </button>
    </div>
    <!-- Tab content -->
    <div class="mt-6">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { IconName } from './AdminIcon.vue'

export interface Tab {
  key: string
  label: string
  icon?: IconName
  badge?: string | number
}

defineProps<{
  tabs: Tab[]
  modelValue: string
}>()

defineEmits<{ 'update:modelValue': [key: string] }>()
</script>
