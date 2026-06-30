<template>
  <div class="flex h-screen overflow-hidden bg-surface">

    <!-- Sidebar -->
    <AppSidebar />

    <!-- Main area — offset by sidebar width -->
    <div
      :class="[
        'flex flex-col flex-1 min-w-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
        collapsed ? 'lg:ml-[68px]' : 'lg:ml-[265px]',
      ]"
    >
      <!-- Topbar -->
      <AppTopbar :title="title" :breadcrumbs="breadcrumbs">
        <slot name="topbar-actions" />
      </AppTopbar>

      <!-- Page content -->
      <main class="flex-1 overflow-y-auto">
        <div class="px-6 lg:px-8 py-6">
          <slot />
        </div>
      </main>
    </div>

    <!-- Toast notifications -->
    <AdminToast />

    <!-- Confirm modal -->
    <AdminConfirmModal />

  </div>
</template>

<script setup lang="ts">
import type { Breadcrumb } from '~/components/AppTopbar.vue'

withDefaults(defineProps<{
  title?: string
  breadcrumbs?: Breadcrumb[]
  fullWidth?: boolean
}>(), {})

const { collapsed, init } = useSidebar()

onMounted(init)
</script>
