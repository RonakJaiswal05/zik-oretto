<template>
  <!-- Mobile overlay -->
  <div
    v-if="mobileOpen"
    class="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm lg:hidden"
    @click="closeMobile"
  />

  <!-- Sidebar -->
  <aside
    :class="[
      'fixed top-0 left-0 bottom-0 z-40 flex flex-col bg-white border-r border-border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
      collapsed ? 'w-[68px]' : 'w-[232px]',
      mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
    ]"
  >
    <!-- Logo -->
    <div :class="['flex items-center border-b border-border shrink-0 overflow-hidden', collapsed ? 'h-14 justify-center px-0' : 'h-14 px-5 gap-3']">
      <div class="w-7 h-7 bg-ink rounded-lg flex items-center justify-center shrink-0">
        <span class="text-white text-xs font-semibold tracking-tight">O</span>
      </div>
      <Transition name="fade-label">
        <div v-if="!collapsed" class="overflow-hidden">
          <p class="text-sm font-semibold text-ink leading-tight whitespace-nowrap">Oretto</p>
          <p class="text-[10px] text-muted uppercase tracking-wider whitespace-nowrap">Admin</p>
        </div>
      </Transition>
    </div>

    <!-- Nav -->
    <nav class="flex-1 overflow-y-auto overflow-x-hidden py-3">

      <!-- Section: Overview -->
      <NavItem name="Dashboard" icon="home" to="/admin" :collapsed="collapsed" exact />

      <!-- Section: Products -->
      <NavSection v-if="!collapsed" label="Products" />
      <div v-else class="my-2 border-t border-border/60 mx-3" />

      <NavGroup
        name="Clothing"
        icon="shirt"
        :collapsed="collapsed"
        :active="isActive('/admin/clothing')"
        :items="[
          { label: 'All pieces', to: '/admin/clothing' },
          { label: 'Add new', to: '/admin/clothing/new' },
        ]"
      />
      <NavGroup
        name="Furniture"
        icon="sofa"
        :collapsed="collapsed"
        :active="isActive('/admin/furniture')"
        :items="[
          { label: 'All pieces', to: '/admin/furniture' },
          { label: 'Add new', to: '/admin/furniture/new' },
        ]"
      />

      <!-- Section: Library -->
      <NavSection v-if="!collapsed" label="Library" />
      <div v-else class="my-2 border-t border-border/60 mx-3" />

      <NavItem name="Categories" icon="tag"   to="/admin/categories" :collapsed="collapsed" />
      <NavItem name="Media"      icon="image"  to="/admin/media"      :collapsed="collapsed" />

      <!-- Section: System -->
      <NavSection v-if="!collapsed" label="System" />
      <div v-else class="my-2 border-t border-border/60 mx-3" />

      <NavItem name="Settings" icon="settings" to="/admin/settings" :collapsed="collapsed" />

    </nav>

    <!-- Footer -->
    <div class="shrink-0 border-t border-border">
      <!-- User row -->
      <div :class="['flex items-center gap-3 px-3 py-3 overflow-hidden', collapsed && 'justify-center']">
        <div class="w-8 h-8 rounded-full bg-neutral-200 flex items-center justify-center shrink-0">
          <AdminIcon name="user" :size="15" class="text-muted" />
        </div>
        <Transition name="fade-label">
          <div v-if="!collapsed" class="flex-1 min-w-0">
            <p class="text-xs font-medium text-ink truncate">Admin</p>
            <p class="text-[10px] text-muted truncate">oretto.com</p>
          </div>
        </Transition>
      </div>

      <!-- Logout -->
      <button
        type="button"
        :class="[
          'flex w-full items-center gap-2.5 px-3 py-2.5 text-xs text-muted hover:text-red-600 hover:bg-red-50 transition-colors border-t border-border',
          collapsed ? 'justify-center' : '',
        ]"
        :title="collapsed ? 'Sign out' : undefined"
        @click="logout"
      >
        <AdminIcon name="logout" :size="16" />
        <span v-if="!collapsed" class="whitespace-nowrap">Sign out</span>
      </button>

      <!-- Collapse toggle (desktop only) -->
      <button
        type="button"
        :class="[
          'hidden lg:flex w-full items-center gap-2.5 px-3 py-2.5 text-xs text-muted hover:text-ink hover:bg-surface transition-colors border-t border-border',
          collapsed ? 'justify-center' : '',
        ]"
        @click="toggle"
      >
        <AdminIcon :name="collapsed ? 'chevron-right' : 'chevron-left'" :size="16" />
        <span v-if="!collapsed" class="whitespace-nowrap">Collapse</span>
      </button>
    </div>
  </aside>
</template>

<script setup lang="ts">
const { collapsed, mobileOpen, toggle, closeMobile } = useSidebar()
const route = useRoute()

function isActive(prefix: string) {
  return route.path.startsWith(prefix)
}

async function logout() {
  await $fetch('/api/admin/auth/logout', { method: 'POST' })
  await navigateTo('/admin/login')
}
</script>

<!-- Sub-components -->
<script lang="ts">
// NavSection label
const NavSection = defineComponent({
  props: { label: String },
  setup(props) {
    return () => h('p', {
      class: 'px-4 pt-4 pb-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted/70 select-none whitespace-nowrap overflow-hidden',
    }, props.label)
  },
})

// NavItem: single link
const NavItem = defineComponent({
  props: { name: String, icon: String, to: String, collapsed: Boolean, exact: Boolean },
  setup(props) {
    const route = useRoute()
    const isActive = computed(() =>
      props.exact ? route.path === props.to : route.path.startsWith(props.to!)
    )
    return () => h(resolveComponent('NuxtLink'), {
      to: props.to,
      class: [
        'group relative flex items-center gap-3 mx-2 px-2.5 py-2 rounded-lg text-sm transition-colors',
        isActive.value
          ? 'bg-ink text-white'
          : 'text-muted hover:text-ink hover:bg-surface',
        props.collapsed && 'justify-center',
      ],
      title: props.collapsed ? props.name : undefined,
    }, () => [
      h(resolveComponent('AdminIcon'), { name: props.icon, size: 18 }),
      !props.collapsed && h('span', { class: 'whitespace-nowrap overflow-hidden' }, props.name),
      // Tooltip when collapsed
      props.collapsed && h('div', {
        class: 'absolute left-full ml-2.5 px-2 py-1 bg-ink text-white text-xs rounded-md whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50',
      }, props.name),
    ])
  },
})

// NavGroup: expandable group with sub-items
const NavGroup = defineComponent({
  props: {
    name: String,
    icon: String,
    collapsed: Boolean,
    active: Boolean,
    items: Array as () => { label: string; to: string }[],
  },
  setup(props) {
    const open = ref(props.active)
    watch(() => props.active, v => { if (v) open.value = true })

    return () => {
      if (props.collapsed) {
        return h(resolveComponent('NuxtLink'), {
          to: props.items![0].to,
          class: [
            'group relative flex items-center justify-center mx-2 px-2.5 py-2 rounded-lg text-sm transition-colors',
            props.active ? 'bg-ink text-white' : 'text-muted hover:text-ink hover:bg-surface',
          ],
          title: props.name,
        }, () => [
          h(resolveComponent('AdminIcon'), { name: props.icon, size: 18 }),
          h('div', {
            class: 'absolute left-full ml-2.5 px-2 py-1 bg-ink text-white text-xs rounded-md whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50',
          }, props.name),
        ])
      }

      return h('div', {}, [
        // Toggle button
        h('button', {
          type: 'button',
          class: [
            'flex items-center gap-3 w-full mx-2 px-2.5 py-2 rounded-lg text-sm transition-colors',
            props.active ? 'text-ink' : 'text-muted hover:text-ink hover:bg-surface',
          ].join(' '),
          style: 'width: calc(100% - 16px)',
          onClick: () => { open.value = !open.value },
        }, [
          h(resolveComponent('AdminIcon'), { name: props.icon, size: 18 }),
          h('span', { class: 'flex-1 text-left whitespace-nowrap overflow-hidden' }, props.name),
          h(resolveComponent('AdminIcon'), {
            name: 'chevron-down',
            size: 14,
            class: ['transition-transform duration-200', open.value ? 'rotate-180' : ''].join(' '),
          }),
        ]),
        // Sub-items
        open.value && h('div', { class: 'ml-7 mt-0.5 mb-1 flex flex-col gap-0.5' },
          props.items!.map(item =>
            h(resolveComponent('NuxtLink'), {
              key: item.to,
              to: item.to,
              class: ({ isActive }: { isActive: boolean }) => [
                'block px-3 py-1.5 text-sm rounded-lg transition-colors',
                isActive ? 'text-ink font-medium bg-surface' : 'text-muted hover:text-ink hover:bg-surface',
              ],
              activeClass: 'text-ink font-medium bg-surface',
            }, () => item.label)
          )
        ),
      ])
    }
  },
})
</script>

<style scoped>
.fade-label-enter-active { transition: opacity 0.2s, width 0.3s; }
.fade-label-leave-active { transition: opacity 0.1s, width 0.2s; }
.fade-label-enter-from, .fade-label-leave-to { opacity: 0; width: 0; }
.fade-label-enter-to, .fade-label-leave-from { opacity: 1; }
</style>
