<template>
  <div class="space-y-2">
    <div class="flex items-end gap-2">
      <AdminInput
        :model-value="modelValue"
        :label="label"
        placeholder="https://…"
        icon-left="image"
        class="flex-1"
        @update:model-value="$emit('update:modelValue', $event)"
      />
      <button
        type="button"
        class="shrink-0 mb-[1px] inline-flex items-center gap-1.5 px-3 h-[38px] text-xs font-medium text-ink border border-border rounded-xl bg-white hover:bg-surface transition-colors whitespace-nowrap"
        @click="pickerOpen = true"
      >
        <AdminIcon name="grid" :size="13" />
        Library
      </button>
    </div>
    <p v-if="hint" class="text-xs text-muted">{{ hint }}</p>

    <div v-if="modelValue" class="relative rounded-xl overflow-hidden bg-surface border border-border h-48 max-w-xs">
      <img
        :src="modelValue"
        :alt="label"
        class="w-full h-full object-contain"
        @error="(e: Event) => ((e.target as HTMLImageElement).style.display = 'none')"
      />
      <button
        type="button"
        class="absolute top-2 right-2 w-6 h-6 rounded-lg bg-ink/60 hover:bg-ink text-white flex items-center justify-center transition-colors"
        @click="$emit('update:modelValue', '')"
      >
        <AdminIcon name="x" :size="11" />
      </button>
    </div>

    <MediaPicker v-model="pickerOpen" @pick="onPick" />
  </div>
</template>

<script setup lang="ts">
defineProps<{ modelValue?: string; label?: string; hint?: string }>()
const emit = defineEmits<{ 'update:modelValue': [v: string] }>()

const pickerOpen = ref(false)
function onPick(url: string) { emit('update:modelValue', url) }
</script>
