<template>
  <div class="space-y-2">
    <div class="flex items-end gap-2">
      <AdminInput
        :model-value="modelValue"
        :label="label"
        placeholder="https://cdn.example.com/video.mp4"
        icon-left="video"
        class="flex-1"
        @update:model-value="$emit('update:modelValue', $event)"
      />
      <button
        type="button"
        class="shrink-0 mb-[1px] inline-flex items-center gap-1.5 px-3 h-[38px] text-xs font-medium text-ink border border-border rounded-xl bg-white hover:bg-surface transition-colors whitespace-nowrap"
        @click="pickerOpen = true"
      >
        <AdminIcon name="video" :size="13" />
        Attach video
      </button>
    </div>
    <p v-if="hint" class="text-xs text-muted">{{ hint }}</p>

    <div v-if="modelValue" class="relative rounded-xl overflow-hidden bg-surface border border-border h-40 flex items-center justify-center">
      <video
        :src="modelValue"
        :poster="poster || undefined"
        class="w-full h-full object-cover"
        preload="metadata"
        muted
      />
      <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div class="bg-black/40 rounded-full p-3">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M7 5l9 5-9 5V5z" fill="white"/>
          </svg>
        </div>
      </div>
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
defineProps<{ modelValue?: string; label?: string; hint?: string; poster?: string }>()
const emit = defineEmits<{ 'update:modelValue': [v: string] }>()

const pickerOpen = ref(false)
function onPick(url: string) { emit('update:modelValue', url) }
</script>
