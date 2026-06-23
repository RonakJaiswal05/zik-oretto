<template>
  <NuxtLayout name="admin" title="Dashboard" :breadcrumbs="[{ label: 'Oretto' }, { label: 'Dashboard' }]">
    <template #topbar-actions>
      <AdminButton variant="secondary" size="sm" icon-left="external" href="https://oretto.testingmcs.com" target="_blank">
        View store
      </AdminButton>
    </template>

    <!-- Stats row -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <StatCard label="Clothing pieces" value="—" icon="shirt" />
      <StatCard label="Furniture pieces" value="—" icon="sofa" />
      <StatCard label="Categories" value="—" icon="tag" />
      <StatCard label="Media files" value="—" icon="image" />
    </div>

    <!-- Quick actions -->
    <div class="mb-8">
      <h2 class="text-xs font-semibold uppercase tracking-wider text-muted mb-3">Quick actions</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <QuickAction
          title="Add clothing"
          description="Create a new clothing product with gallery and specs"
          icon="shirt"
          to="/admin/clothing/new"
        />
        <QuickAction
          title="Add furniture"
          description="Create a new furniture product with dimensions and specs"
          icon="sofa"
          to="/admin/furniture/new"
        />
        <QuickAction
          title="Upload media"
          description="Upload images and videos to the media library"
          icon="upload"
          to="/admin/media"
        />
      </div>
    </div>

    <!-- Setup notice -->
    <div class="rounded-xl bg-amber-50 border border-amber-200 px-5 py-4 flex items-start gap-3">
      <AdminIcon name="alert" :size="18" class="text-amber-600 shrink-0 mt-0.5" />
      <div>
        <p class="text-sm font-medium text-amber-900">Database & auth not yet configured</p>
        <p class="text-sm text-amber-700 mt-1">
          M3 sets up JWT auth and the SQLite database. Until then, login is blocked and all data is placeholder.
          <NuxtLink to="/admin/settings" class="underline hover:no-underline">Go to settings →</NuxtLink>
        </p>
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

// Sub-components defined locally
const StatCard = defineComponent({
  props: { label: String, value: String, icon: String },
  setup(props) {
    return () => h('div', {
      class: 'bg-white rounded-xl border border-border px-5 py-4 flex items-center gap-4',
    }, [
      h('div', { class: 'w-10 h-10 rounded-lg bg-surface flex items-center justify-center shrink-0' },
        h(resolveComponent('AdminIcon'), { name: props.icon, size: 20, class: 'text-muted' })
      ),
      h('div', {}, [
        h('p', { class: 'text-2xl font-semibold text-ink' }, props.value),
        h('p', { class: 'text-xs text-muted mt-0.5' }, props.label),
      ]),
    ])
  },
})

const QuickAction = defineComponent({
  props: { title: String, description: String, icon: String, to: String },
  setup(props) {
    return () => h(resolveComponent('NuxtLink'), {
      to: props.to,
      class: 'group bg-white rounded-xl border border-border px-5 py-4 hover:border-neutral-300 hover:shadow-sm transition-all flex items-start gap-4',
    }, () => [
      h('div', { class: 'w-9 h-9 rounded-lg bg-surface flex items-center justify-center shrink-0 group-hover:bg-neutral-100 transition-colors' },
        h(resolveComponent('AdminIcon'), { name: props.icon, size: 18, class: 'text-muted' })
      ),
      h('div', {}, [
        h('p', { class: 'text-sm font-medium text-ink' }, props.title),
        h('p', { class: 'text-xs text-muted mt-0.5 leading-relaxed' }, props.description),
      ]),
    ])
  },
})
</script>
