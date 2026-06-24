<template>
  <AdminModal :model-value="modelValue" title="Media library" size="xl" @update:model-value="$emit('update:modelValue', $event)">
    <MediaLibrary :selected="selected" @pick="onPick" />
    <template #footer>
      <AdminButton variant="secondary" @click="$emit('update:modelValue', false)">Cancel</AdminButton>
      <AdminButton :disabled="!selected" @click="onConfirm">
        {{ selected ? `Use "${truncate(selected.filename)}"` : 'Select a file' }}
      </AdminButton>
    </template>
  </AdminModal>
</template>

<script setup lang="ts">
import type { MediaFile } from './MediaLibrary.vue'

defineProps<{ modelValue: boolean }>()
const emit = defineEmits<{
  'update:modelValue': [v: boolean]
  pick: [url: string, file: MediaFile]
}>()

const selected = ref<MediaFile | null>(null)

function onPick(f: MediaFile) { selected.value = f }

function onConfirm() {
  if (!selected.value) return
  emit('pick', selected.value.b2Url, selected.value)
  emit('update:modelValue', false)
  selected.value = null
}

function truncate(s: string, n = 24) {
  return s.length > n ? s.slice(0, n) + '…' : s
}
</script>
