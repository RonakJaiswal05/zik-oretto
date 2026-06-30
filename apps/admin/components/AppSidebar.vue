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
      collapsed ? 'w-[68px]' : 'w-[265px]',
      mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
    ]"
  >
    <!-- Logo -->
    <div :class="['flex items-center border-b border-border shrink-0 overflow-hidden transition-all duration-300', collapsed ? 'h-[60px] justify-center px-0' : 'h-[60px] px-5']">
      <NuxtLink to="/admin" class="flex items-center gap-3 min-w-0">
        <!-- Collapsed: small "O" monogram -->
        <Transition name="fade-label">
          <div v-if="collapsed" class="w-7 h-7 bg-ink rounded-lg flex items-center justify-center shrink-0">
            <span class="text-white text-xs font-bold tracking-tight">O</span>
          </div>
        </Transition>
        <!-- Expanded: full logo -->
        <Transition name="fade-label">
          <OrettoLogo v-if="!collapsed" :width="88" :height="46" svg-class="text-ink shrink-0" />
        </Transition>
      </NuxtLink>
    </div>

    <!-- Nav -->
    <nav class="flex-1 overflow-y-auto overflow-x-hidden py-3 scrollbar-none">

      <NavItem name="Dashboard" icon="home" to="/admin" :collapsed="collapsed" exact />

      <NavSection v-if="!collapsed" label="Products" :collapsed="collapsed" />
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
      <NavGroup
        name="Experience"
        icon="experience"
        :collapsed="collapsed"
        :active="isActive('/admin/experience')"
        :items="[
          { label: 'All experiences', to: '/admin/experience' },
          { label: 'Add new', to: '/admin/experience/new' },
        ]"
      />

      <NavSection v-if="!collapsed" label="Pages" :collapsed="collapsed" />
      <div v-else class="my-2 border-t border-border/60 mx-3" />

      <NavItem name="Homepage" icon="home" to="/admin/pages/homepage" :collapsed="collapsed" />

      <NavSection v-if="!collapsed" label="Library" :collapsed="collapsed" />
      <div v-else class="my-2 border-t border-border/60 mx-3" />

      <NavItem name="Categories"  icon="tag"        to="/admin/categories"  :collapsed="collapsed" />
      <NavItem name="Navigation"  icon="menu"       to="/admin/navigation"  :collapsed="collapsed" />
      <NavItem name="Media"       icon="image"      to="/admin/media"       :collapsed="collapsed" />

      <NavSection v-if="!collapsed" label="System" :collapsed="collapsed" />
      <div v-else class="my-2 border-t border-border/60 mx-3" />

      <NavItem name="Settings" icon="settings" to="/admin/settings" :collapsed="collapsed" />

    </nav>

    <!-- Footer -->
    <div class="shrink-0 border-t border-border">
      <!-- User row -->
      <div :class="['flex items-center gap-3 px-3 py-3 overflow-hidden', collapsed && 'justify-center']">
        <div class="w-8 h-8 rounded-full bg-surface flex items-center justify-center shrink-0 border border-border">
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
import AdminIconCmp from '~/components/ui/AdminIcon.vue'

const NavSection = defineComponent({
  props: { label: String, collapsed: Boolean },
  setup(props) {
    return () => h('div', {
      class: 'section-label mx-1 mt-2',
    }, props.label)
  },
})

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
        'group relative flex items-center gap-2.5 mx-2 px-3 py-2 rounded-lg text-sm transition-colors',
        isActive.value
          ? 'bg-ink/[0.07] text-ink font-medium'
          : 'text-muted hover:text-ink hover:bg-ink/[0.04]',
        props.collapsed && 'justify-center',
      ],
      title: props.collapsed ? props.name : undefined,
    }, () => [
      h(AdminIconCmp, { name: props.icon, size: 18 }),
      !props.collapsed && h('span', { class: 'whitespace-nowrap overflow-hidden' }, props.name),
      props.collapsed && h('div', {
        class: 'absolute left-full ml-2.5 px-2 py-1 bg-ink text-white text-xs rounded-md whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50',
      }, props.name),
    ])
  },
})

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
    const route = useRoute()
    watch(() => props.active, v => { if (v) open.value = true })

    return () => {
      if (props.collapsed) {
        return h(resolveComponent('NuxtLink'), {
          to: props.items![0].to,
          class: [
            'group relative flex items-center justify-center mx-2 px-3 py-2 rounded-lg text-sm transition-colors no-underline',
            props.active ? 'bg-ink/[0.07] text-ink font-medium' : 'text-muted hover:text-ink hover:bg-ink/[0.04]',
          ],
          title: props.name,
        }, () => [
          h(AdminIconCmp, { name: props.icon, size: 18 }),
          h('div', {
            class: 'absolute left-full ml-2.5 px-2 py-1 bg-ink text-white text-xs rounded-md whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50',
          }, props.name),
        ])
      }

      return h('div', {}, [
        h('button', {
          type: 'button',
          class: [
            'flex items-center gap-2.5 w-[calc(100%-16px)] mx-2 px-3 py-2 rounded-lg text-sm transition-colors',
            props.active ? 'text-ink' : 'text-muted hover:text-ink hover:bg-ink/[0.04]',
          ].join(' '),
          onClick: () => { open.value = !open.value },
        }, [
          h(AdminIconCmp, { name: props.icon, size: 18 }),
          h('span', { class: 'flex-1 text-left whitespace-nowrap overflow-hidden' }, props.name),
          h(AdminIconCmp, {
            name: 'chevron-down',
            size: 14,
            class: ['transition-transform duration-200', open.value ? 'rotate-180' : ''].join(' '),
          }),
        ]),
        open.value && h('div', { class: 'ml-9 mt-0.5 mb-1 flex flex-col gap-0.5' },
          props.items!.map(item => {
            const isItemActive = route.path === item.to
            return h(resolveComponent('NuxtLink'), {
              key: item.to,
              to: item.to,
              class: [
                'block px-3 py-1.5 text-sm rounded-lg transition-colors no-underline',
                isItemActive
                  ? 'text-ink font-medium bg-ink/[0.06]'
                  : 'text-muted hover:text-ink hover:bg-ink/[0.04]',
              ],
            }, () => item.label)
          })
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
