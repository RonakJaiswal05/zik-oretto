<template>
  <div class="min-h-screen bg-surface flex items-center justify-center">
    <div class="text-center">
      <p class="text-xs uppercase tracking-[0.3em] text-muted mb-3">Oretto Admin</p>
      <h1 class="text-3xl font-medium text-ink tracking-tight mb-2">Dashboard</h1>
      <p class="text-sm text-muted">M1 complete — monorepo scaffold running.</p>
      <p class="text-xs text-muted mt-6">UI system coming in M2.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
</script>
