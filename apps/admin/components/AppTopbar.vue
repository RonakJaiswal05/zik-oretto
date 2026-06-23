<template>
  <header class="sticky top-0 z-20 flex items-center gap-4 h-14 px-4 lg:px-6 bg-white border-b border-border shrink-0">
    <!-- Mobile hamburger -->
    <button
      type="button"
      class="lg:hidden p-1.5 rounded-lg text-muted hover:text-ink hover:bg-surface transition-colors"
      @click="openMobile"
    >
      <AdminIcon name="menu" :size="20" />
    </button>

    <!-- Title -->
    <div class="flex-1 min-w-0">
      <h1 v-if="title" class="text-sm font-semibold text-ink truncate">{{ title }}</h1>
      <div v-if="breadcrumbs?.length" class="flex items-center gap-1.5 text-xs text-muted">
        <template v-for="(crumb, i) in breadcrumbs" :key="i">
          <NuxtLink v-if="crumb.to" :to="crumb.to" class="hover:text-ink transition-colors">{{ crumb.label }}</NuxtLink>
          <span v-else>{{ crumb.label }}</span>
          <AdminIcon v-if="i < breadcrumbs.length - 1" name="chevron-right" :size="12" class="text-muted/50" />
        </template>
      </div>
    </div>

    <!-- Actions slot -->
    <div class="flex items-center gap-2 shrink-0">
      <slot />
    </div>
  </header>
</template>

<script setup lang="ts">
export interface Breadcrumb {
  label: string
  to?: string
}

defineProps<{
  title?: string
  breadcrumbs?: Breadcrumb[]
}>()

const { openMobile } = useSidebar()
</script>
