<template>
  <div class="min-h-screen bg-surface flex items-center justify-center px-4">
    <div class="w-full max-w-sm">

      <!-- Logo -->
      <div class="flex flex-col items-center mb-10 gap-3">
        <OrettoLogo :width="110" :height="57" svg-class="text-ink" />
        <span class="text-[10px] uppercase tracking-[0.25em] text-muted">Admin</span>
      </div>

      <!-- Form -->
      <form class="space-y-4" @submit.prevent="login">
        <div>
          <label class="block text-xs uppercase tracking-widest text-muted mb-2">Email</label>
          <input
            v-model="email"
            type="email"
            required
            autocomplete="email"
            class="w-full px-4 py-3 bg-white border border-border rounded-lg text-sm text-ink placeholder-muted focus:outline-none focus:border-ink transition-colors"
            placeholder="admin@oretto.com"
          />
        </div>
        <div>
          <label class="block text-xs uppercase tracking-widest text-muted mb-2">Password</label>
          <input
            v-model="password"
            type="password"
            required
            autocomplete="current-password"
            class="w-full px-4 py-3 bg-white border border-border rounded-lg text-sm text-ink placeholder-muted focus:outline-none focus:border-ink transition-colors"
            placeholder="••••••••"
          />
        </div>

        <p v-if="error" class="text-xs text-red-600">{{ error }}</p>

        <button
          type="submit"
          :disabled="loading"
          class="w-full py-3 bg-ink text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition-colors disabled:opacity-50"
        >
          {{ loading ? 'Signing in…' : 'Sign in' }}
        </button>
      </form>

    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const email    = ref('')
const password = ref('')
const loading  = ref(false)
const error    = ref('')

async function login() {
  loading.value = true
  error.value = ''
  try {
    await $fetch('/api/admin/auth/login', {
      method: 'POST',
      body: { email: email.value, password: password.value },
    })
    window.location.href = '/admin'
  } catch (e: any) {
    error.value = e?.data?.message ?? 'Invalid credentials'
  } finally {
    loading.value = false
  }
}
</script>
