<template>
  <div class="flex flex-col gap-1.5">
    <label v-if="label" :for="id" class="text-xs font-medium text-neutral-500 uppercase tracking-wider">
      {{ label }}<span v-if="required" class="text-red-500 ml-0.5">*</span>
    </label>
    <div class="relative">
      <select
        :id="id"
        :value="modelValue"
        :required="required"
        :disabled="disabled"
        class="w-full h-9 pl-3 pr-8 bg-white border border-border rounded-lg text-sm text-ink appearance-none transition-colors focus:outline-none focus:ring-2 focus:ring-ink/10 focus:border-ink disabled:opacity-50 disabled:cursor-not-allowed"
        @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
      >
        <option v-if="placeholder" value="" disabled :selected="!modelValue">{{ placeholder }}</option>
        <slot />
      </select>
      <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2.5">
        <AdminIcon name="chevron-down" :size="16" class="text-muted" />
      </div>
    </div>
    <p v-if="error" class="text-xs text-red-600">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  modelValue?: string
  label?: string
  id?: string
  placeholder?: string
  required?: boolean
  disabled?: boolean
  error?: string
}>(), {})

defineEmits<{ 'update:modelValue': [value: string] }>()
</script>
