<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="state.open"
        class="fixed inset-0 z-[9999] flex items-center justify-center p-4"
        @click.self="respond(false)"
      >
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-black/40 backdrop-blur-sm" @click="respond(false)" />

        <!-- Panel -->
        <div class="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden">
          <!-- Top bar -->
          <div class="px-6 pt-6 pb-5">
            <div class="flex items-start gap-4">
              <!-- Icon -->
              <div
                class="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                :class="state.danger ? 'bg-red-50' : 'bg-neutral-100'"
              >
                <svg v-if="state.danger" width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M12 9v4M12 17h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="#ef4444" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="#111" stroke-width="1.6"/>
                  <path d="M12 8v4M12 16h.01" stroke="#111" stroke-width="1.6" stroke-linecap="round"/>
                </svg>
              </div>
              <div class="flex-1 min-w-0 pt-0.5">
                <p class="text-sm font-semibold text-ink mb-1">{{ state.title }}</p>
                <p class="text-sm text-muted leading-relaxed">{{ state.message }}</p>
              </div>
            </div>
          </div>

          <!-- Divider -->
          <div class="border-t border-border mx-0" />

          <!-- Actions -->
          <div class="flex items-center gap-2 px-6 py-4">
            <button
              type="button"
              class="flex-1 h-9 rounded-lg border border-border text-sm font-medium text-ink hover:bg-surface transition-colors"
              @click="respond(false)"
            >
              Cancel
            </button>
            <button
              type="button"
              class="flex-1 h-9 rounded-lg text-sm font-medium transition-colors"
              :class="state.danger
                ? 'bg-red-500 hover:bg-red-600 text-white'
                : 'bg-ink hover:bg-ink/85 text-white'"
              @click="respond(true)"
            >
              {{ state.confirmLabel }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
const { state, respond } = useConfirm()
</script>

<style scoped>
.modal-enter-active { transition: opacity 0.18s ease; }
.modal-leave-active { transition: opacity 0.15s ease; }
.modal-enter-from,
.modal-leave-to     { opacity: 0; }

.modal-enter-active .relative,
.modal-leave-active .relative {
  transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
}
.modal-enter-from .relative { transform: scale(0.95) translateY(8px); }
.modal-leave-to   .relative { transform: scale(0.96) translateY(4px); }
</style>
