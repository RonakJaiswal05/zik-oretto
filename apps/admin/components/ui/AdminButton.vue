<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :type="href ? undefined : (type ?? 'button')"
    :disabled="disabled || loading"
    :class="[
      'inline-flex items-center justify-center gap-2 font-medium transition-all select-none',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ink',
      'disabled:opacity-40 disabled:cursor-not-allowed',
      sizeClass,
      variantClass,
    ]"
  >
    <AdminIcon v-if="loading" name="spinner" :size="iconSize" class="animate-spin opacity-70" />
    <AdminIcon v-else-if="iconLeft" :name="iconLeft" :size="iconSize" />
    <span v-if="$slots.default"><slot /></span>
    <AdminIcon v-if="iconRight && !loading" :name="iconRight" :size="iconSize" />
  </component>
</template>

<script setup lang="ts">
import type { IconName } from './AdminIcon.vue'

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'xs' | 'sm' | 'md' | 'lg'
  iconLeft?: IconName
  iconRight?: IconName
  loading?: boolean
  disabled?: boolean
  href?: string
  type?: 'button' | 'submit' | 'reset'
}>(), {
  variant: 'primary',
  size: 'md',
})

const sizeClass = computed(() => ({
  xs: 'h-7 px-2.5 text-xs rounded-md',
  sm: 'h-8 px-3 text-sm rounded-lg',
  md: 'h-9 px-4 text-sm rounded-lg',
  lg: 'h-11 px-5 text-base rounded-xl',
})[props.size])

const variantClass = computed(() => ({
  primary:   'bg-ink text-white hover:bg-neutral-800 active:bg-neutral-900',
  secondary: 'bg-white text-ink border border-border hover:bg-surface active:bg-neutral-100',
  ghost:     'text-muted hover:text-ink hover:bg-surface active:bg-neutral-100',
  danger:    'bg-red-600 text-white hover:bg-red-700 active:bg-red-800',
})[props.variant])

const iconSize = computed(() => ({ xs: 14, sm: 15, md: 16, lg: 18 })[props.size])
</script>
