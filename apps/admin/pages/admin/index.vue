<template>
  <NuxtLayout name="admin" title="Dashboard" :breadcrumbs="[{ label: 'Oretto' }, { label: 'Dashboard' }]">
    <template #topbar-actions>
      <AdminButton variant="secondary" size="sm" icon-left="external" href="https://oretto.testingmcs.com" target="_blank">
        View store
      </AdminButton>
    </template>

    <!-- Stats row -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div class="stat-card">
        <div class="stat-icon"><AdminIcon name="shirt" :size="20" class="text-muted" /></div>
        <div>
          <p class="stat-value">{{ pending ? '—' : (stats?.clothing.total ?? 0) }}</p>
          <p class="stat-label">Clothing pieces</p>
          <p v-if="stats" class="stat-sub">{{ stats.clothing.published }} published · {{ stats.clothing.drafts }} draft</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon"><AdminIcon name="sofa" :size="20" class="text-muted" /></div>
        <div>
          <p class="stat-value">{{ pending ? '—' : (stats?.furniture.total ?? 0) }}</p>
          <p class="stat-label">Furniture pieces</p>
          <p v-if="stats" class="stat-sub">{{ stats.furniture.published }} published · {{ stats.furniture.drafts }} draft</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon"><AdminIcon name="tag" :size="20" class="text-muted" /></div>
        <div>
          <p class="stat-value">{{ pending ? '—' : (stats?.categories ?? 0) }}</p>
          <p class="stat-label">Categories</p>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon"><AdminIcon name="image" :size="20" class="text-muted" /></div>
        <div>
          <p class="stat-value">{{ pending ? '—' : (stats?.media ?? 0) }}</p>
          <p class="stat-label">Media files</p>
        </div>
      </div>
    </div>

    <!-- Lower grid: Quick actions + Recent activity -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">

      <!-- Quick actions -->
      <div>
        <h2 class="section-heading">Quick actions</h2>
        <div class="space-y-2">
          <NuxtLink to="/admin/clothing/new" class="quick-action group">
            <div class="quick-icon group-hover:bg-neutral-100"><AdminIcon name="shirt" :size="18" class="text-muted" /></div>
            <div>
              <p class="text-sm font-medium text-ink">Add clothing</p>
              <p class="text-xs text-muted mt-0.5">New product with gallery and specs</p>
            </div>
          </NuxtLink>
          <NuxtLink to="/admin/furniture/new" class="quick-action group">
            <div class="quick-icon group-hover:bg-neutral-100"><AdminIcon name="sofa" :size="18" class="text-muted" /></div>
            <div>
              <p class="text-sm font-medium text-ink">Add furniture</p>
              <p class="text-xs text-muted mt-0.5">New product with dimensions and specs</p>
            </div>
          </NuxtLink>
          <NuxtLink to="/admin/media" class="quick-action group">
            <div class="quick-icon group-hover:bg-neutral-100"><AdminIcon name="upload" :size="18" class="text-muted" /></div>
            <div>
              <p class="text-sm font-medium text-ink">Upload media</p>
              <p class="text-xs text-muted mt-0.5">Add images and videos to the library</p>
            </div>
          </NuxtLink>
          <NuxtLink to="/admin/categories" class="quick-action group">
            <div class="quick-icon group-hover:bg-neutral-100"><AdminIcon name="tag" :size="18" class="text-muted" /></div>
            <div>
              <p class="text-sm font-medium text-ink">Manage categories</p>
              <p class="text-xs text-muted mt-0.5">Add or reorder clothing and furniture categories</p>
            </div>
          </NuxtLink>
        </div>
      </div>

      <!-- Recent activity -->
      <div class="lg:col-span-2">
        <h2 class="section-heading">Recent activity</h2>
        <div class="bg-white rounded-xl border border-border overflow-hidden">

          <!-- Loading skeleton -->
          <div v-if="pending" class="divide-y divide-border">
            <div v-for="i in 5" :key="i" class="flex items-center gap-3 px-5 py-3.5">
              <div class="h-4 w-16 bg-neutral-100 rounded animate-pulse" />
              <div class="h-4 flex-1 bg-neutral-100 rounded animate-pulse" />
              <div class="h-4 w-14 bg-neutral-100 rounded animate-pulse" />
              <div class="h-4 w-10 bg-neutral-100 rounded animate-pulse" />
            </div>
          </div>

          <!-- Empty state -->
          <div v-else-if="!stats?.recent.length" class="px-5 py-10 text-center">
            <p class="text-sm text-muted">No products yet.</p>
            <p class="text-xs text-muted mt-1">Add your first clothing or furniture piece to see activity here.</p>
          </div>

          <!-- Activity rows -->
          <div v-else class="divide-y divide-border">
            <NuxtLink
              v-for="item in stats.recent"
              :key="`${item.type}-${item.id}`"
              :to="`/admin/${item.type}/${item.id}`"
              class="flex items-center gap-3 px-5 py-3.5 hover:bg-surface transition-colors"
            >
              <span class="type-pill" :class="item.type">
                {{ item.type === 'clothing' ? 'Clothing' : 'Furniture' }}
              </span>
              <p class="flex-1 text-sm text-ink truncate min-w-0">{{ item.name }}</p>
              <AdminBadge :variant="item.status === 'published' ? 'published' : 'draft'" class="shrink-0">
                {{ item.status }}
              </AdminBadge>
              <span class="text-xs text-muted shrink-0 w-14 text-right">{{ timeAgo(item.updatedAt) }}</span>
            </NuxtLink>
          </div>

        </div>
      </div>

    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

const headers = useRequestHeaders(['cookie'])
const { data: stats, pending } = await useAsyncData('admin-stats', () => $fetch<any>('/api/admin/stats', { headers }))

function timeAgo(dateStr: string | null) {
  if (!dateStr) return ''
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1)  return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24)  return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}
</script>

<style scoped>
.stat-card  { @apply bg-white rounded-xl border border-border px-5 py-4 flex items-center gap-4; }
.stat-icon  { @apply w-10 h-10 rounded-lg bg-surface flex items-center justify-center shrink-0; }
.stat-value { @apply text-2xl font-semibold text-ink; }
.stat-label { @apply text-xs text-muted mt-0.5; }
.stat-sub   { @apply text-[10px] text-muted mt-1; }

.section-heading { @apply text-xs font-semibold uppercase tracking-wider text-muted mb-3; }

.quick-action { @apply flex items-center gap-3 bg-white rounded-xl border border-border px-4 py-3.5 hover:border-neutral-300 hover:shadow-sm transition-all; }
.quick-icon   { @apply w-9 h-9 rounded-lg bg-surface flex items-center justify-center shrink-0 transition-colors; }

.type-pill           { @apply inline-block text-[10px] font-medium uppercase tracking-wide px-2 py-0.5 rounded-full shrink-0; }
.type-pill.clothing  { @apply bg-indigo-50 text-indigo-600; }
.type-pill.furniture { @apply bg-amber-50 text-amber-700; }
</style>
