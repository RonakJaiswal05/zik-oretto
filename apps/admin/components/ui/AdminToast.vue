<template>
  <Teleport to="body">
    <div class="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 pointer-events-none">
      <TransitionGroup
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="opacity-0 translate-y-2 scale-95"
        enter-to-class="opacity-100 translate-y-0 scale-100"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0 scale-90"
      >
        <div
          v-for="toast in toasts"
          :key="toast.id"
          :class="[
            'pointer-events-auto flex items-start gap-3 px-4 py-3 rounded-xl shadow-panel text-sm font-medium min-w-[280px] max-w-sm border',
            typeClass[toast.type],
          ]"
        >
          <AdminIcon :name="iconMap[toast.type]" :size="17" class="shrink-0 mt-0.5" />
          <span class="flex-1 leading-5">{{ toast.message }}</span>
          <button
            type="button"
            class="shrink-0 opacity-50 hover:opacity-100 transition-opacity p-0.5"
            @click="remove(toast.id)"
          >
            <AdminIcon name="x" :size="14" />
          </button>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import type { IconName } from './AdminIcon.vue'

const { toasts, remove } = useToast()

const typeClass = {
  success: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  error:   'bg-red-50 text-red-800 border-red-200',
  info:    'bg-white text-ink border-border shadow-card',
}

const iconMap: Record<string, IconName> = {
  success: 'check',
  error:   'alert',
  info:    'info',
}
</script>
