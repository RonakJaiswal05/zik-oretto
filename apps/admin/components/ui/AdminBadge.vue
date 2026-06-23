<template>
  <span :class="['inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium', classes[variant]]">
    <span :class="['w-1.5 h-1.5 rounded-full', dotClass[variant]]" />
    <slot />
  </span>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{ variant?: 'published' | 'draft' | 'danger' | 'info' | 'warning' }>(),
  { variant: 'draft' }
)

const classes = {
  published: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100',
  draft:     'bg-neutral-100 text-neutral-600 ring-1 ring-neutral-200',
  danger:    'bg-red-50 text-red-700 ring-1 ring-red-100',
  info:      'bg-blue-50 text-blue-700 ring-1 ring-blue-100',
  warning:   'bg-amber-50 text-amber-700 ring-1 ring-amber-100',
}

const dotClass = {
  published: 'bg-emerald-500',
  draft:     'bg-neutral-400',
  danger:    'bg-red-500',
  info:      'bg-blue-500',
  warning:   'bg-amber-500',
}
</script>
