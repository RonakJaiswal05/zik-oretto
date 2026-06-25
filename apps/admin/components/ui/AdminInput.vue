<template>
  <div class="flex flex-col gap-1.5">
    <label v-if="label" :for="id" class="text-xs font-medium text-muted uppercase tracking-wider">
      {{ label }}<span v-if="required" class="text-red-500 ml-0.5">*</span>
    </label>
    <div class="relative">
      <div v-if="iconLeft" class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
        <AdminIcon :name="iconLeft" :size="15" class="text-muted" />
      </div>
      <component
        :is="multiline ? 'textarea' : 'input'"
        :id="id"
        v-bind="$attrs"
        :value="modelValue"
        :type="type"
        :placeholder="placeholder"
        :required="required"
        :disabled="disabled"
        :rows="multiline ? (rows ?? 4) : undefined"
        :class="[
          'w-full bg-white border text-sm text-ink placeholder-muted/60 transition-colors',
          'focus:outline-none focus:ring-2 focus:ring-ink/10 focus:border-ink/40',
          'disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-surface',
          multiline ? 'rounded-lg py-2.5 resize-none' : 'h-9 rounded-lg',
          iconLeft ? 'pl-9' : 'pl-3',
          iconRight ? 'pr-9' : 'pr-3',
          error ? 'border-red-400 focus:border-red-400 focus:ring-red-100' : 'border-border',
        ]"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      />
      <div v-if="iconRight" class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
        <AdminIcon :name="iconRight" :size="15" class="text-muted" />
      </div>
    </div>
    <p v-if="error" class="text-xs text-red-600">{{ error }}</p>
    <p v-else-if="hint" class="text-xs text-muted">{{ hint }}</p>
  </div>
</template>

<script setup lang="ts">
import type { IconName } from './AdminIcon.vue'

defineOptions({ inheritAttrs: false })

withDefaults(defineProps<{
  modelValue?: string | number
  label?: string
  id?: string
  type?: string
  placeholder?: string
  required?: boolean
  disabled?: boolean
  error?: string
  hint?: string
  iconLeft?: IconName
  iconRight?: IconName
  multiline?: boolean
  rows?: number
}>(), { type: 'text' })

defineEmits<{ 'update:modelValue': [value: string] }>()
</script>
