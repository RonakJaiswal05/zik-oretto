<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :target="target"
    :type="href ? undefined : (type ?? 'button')"
    :disabled="disabled || loading"
    :class="[
      'inline-flex items-center justify-center gap-2 font-medium transition-all select-none',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ink/30',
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
  target?: string
  type?: 'button' | 'submit' | 'reset'
}>(), {
  variant: 'primary',
  size: 'md',
})

const sizeClass = computed(() => ({
  xs: 'h-7 px-2.5 text-xs rounded-lg',
  sm: 'h-8 px-3 text-xs rounded-lg',
  md: 'h-9 px-4 text-sm rounded-lg',
  lg: 'h-10 px-5 text-sm rounded-lg',
})[props.size])

const variantClass = computed(() => ({
  primary:   'bg-ink text-white hover:bg-ink/90 active:bg-ink/80',
  secondary: 'bg-white text-ink border border-border hover:bg-surface hover:border-border active:bg-surface',
  ghost:     'text-muted hover:text-ink hover:bg-ink/[0.05] active:bg-ink/[0.08]',
  danger:    'bg-red-600 text-white hover:bg-red-700 active:bg-red-800',
})[props.variant])

const iconSize = computed(() => ({ xs: 14, sm: 15, md: 16, lg: 17 })[props.size])
</script>
