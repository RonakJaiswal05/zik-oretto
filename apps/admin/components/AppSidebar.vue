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
        <div v-if="collapsed" class="w-7 h-7 bg-ink rounded-lg flex items-center justify-center shrink-0">
          <span class="text-white text-xs font-bold tracking-tight">O</span>
        </div>
        <OrettoLogo v-else :width="88" :height="46" svg-class="text-ink shrink-0" />
      </NuxtLink>
    </div>

    <!-- Nav -->
    <nav class="flex-1 overflow-y-auto overflow-x-hidden py-3 scrollbar-none">

      <!-- Dashboard -->
      <NuxtLink
        to="/admin"
        :class="navItemClass(route.path === '/admin')"
        :title="collapsed ? 'Dashboard' : undefined"
      >
        <AdminIcon name="home" :size="18" />
        <span v-if="!collapsed" class="whitespace-nowrap overflow-hidden">Dashboard</span>
        <span v-if="collapsed" class="nav-tooltip">Dashboard</span>
      </NuxtLink>

      <!-- Products -->
      <div v-if="!collapsed" class="section-label mx-1 mt-2">Products</div>
      <div v-else class="my-2 border-t border-border/60 mx-3" />

      <!-- Clothing group -->
      <template v-if="!collapsed">
        <button type="button" :class="navGroupBtnClass(isActive('/admin/clothing'))" @click="toggle_('clothing')">
          <AdminIcon name="shirt" :size="18" />
          <span class="flex-1 text-left whitespace-nowrap overflow-hidden">Clothing</span>
          <AdminIcon name="chevron-down" :size="14" :class="open.clothing ? 'rotate-180' : ''" class="transition-transform duration-200" />
        </button>
        <div v-if="open.clothing" class="ml-9 mt-0.5 mb-1 flex flex-col gap-0.5">
          <NuxtLink to="/admin/clothing" :class="navSubItemClass(route.path === '/admin/clothing')">All pieces</NuxtLink>
          <NuxtLink to="/admin/clothing/new" :class="navSubItemClass(route.path === '/admin/clothing/new')">Add new</NuxtLink>
        </div>
      </template>
      <NuxtLink v-else to="/admin/clothing" :class="navIconClass(isActive('/admin/clothing'))" title="Clothing">
        <AdminIcon name="shirt" :size="18" />
      </NuxtLink>

      <!-- Furniture group -->
      <template v-if="!collapsed">
        <button type="button" :class="navGroupBtnClass(isActive('/admin/furniture'))" @click="toggle_('furniture')">
          <AdminIcon name="sofa" :size="18" />
          <span class="flex-1 text-left whitespace-nowrap overflow-hidden">Furniture</span>
          <AdminIcon name="chevron-down" :size="14" :class="open.furniture ? 'rotate-180' : ''" class="transition-transform duration-200" />
        </button>
        <div v-if="open.furniture" class="ml-9 mt-0.5 mb-1 flex flex-col gap-0.5">
          <NuxtLink to="/admin/furniture" :class="navSubItemClass(route.path === '/admin/furniture')">All pieces</NuxtLink>
          <NuxtLink to="/admin/furniture/new" :class="navSubItemClass(route.path === '/admin/furniture/new')">Add new</NuxtLink>
        </div>
      </template>
      <NuxtLink v-else to="/admin/furniture" :class="navIconClass(isActive('/admin/furniture'))" title="Furniture">
        <AdminIcon name="sofa" :size="18" />
      </NuxtLink>

      <!-- Experience group -->
      <template v-if="!collapsed">
        <button type="button" :class="navGroupBtnClass(isActive('/admin/experience'))" @click="toggle_('experience')">
          <AdminIcon name="experience" :size="18" />
          <span class="flex-1 text-left whitespace-nowrap overflow-hidden">Experience</span>
          <AdminIcon name="chevron-down" :size="14" :class="open.experience ? 'rotate-180' : ''" class="transition-transform duration-200" />
        </button>
        <div v-if="open.experience" class="ml-9 mt-0.5 mb-1 flex flex-col gap-0.5">
          <NuxtLink to="/admin/experience" :class="navSubItemClass(route.path === '/admin/experience')">All experiences</NuxtLink>
          <NuxtLink to="/admin/experience/new" :class="navSubItemClass(route.path.startsWith('/admin/experience/') && route.path !== '/admin/experience/')">Add new</NuxtLink>
        </div>
      </template>
      <NuxtLink v-else to="/admin/experience" :class="navIconClass(isActive('/admin/experience'))" title="Experience">
        <AdminIcon name="experience" :size="18" />
      </NuxtLink>

      <!-- Pages -->
      <div v-if="!collapsed" class="section-label mx-1 mt-2">Pages</div>
      <div v-else class="my-2 border-t border-border/60 mx-3" />

      <NuxtLink to="/admin/pages/homepage" :class="navItemClass(route.path === '/admin/pages/homepage')" :title="collapsed ? 'Homepage' : undefined">
        <AdminIcon name="home" :size="18" />
        <span v-if="!collapsed" class="whitespace-nowrap overflow-hidden">Homepage</span>
        <span v-if="collapsed" class="nav-tooltip">Homepage</span>
      </NuxtLink>

      <!-- Library -->
      <div v-if="!collapsed" class="section-label mx-1 mt-2">Library</div>
      <div v-else class="my-2 border-t border-border/60 mx-3" />

      <NuxtLink to="/admin/categories" :class="navItemClass(isActive('/admin/categories'))" :title="collapsed ? 'Categories' : undefined">
        <AdminIcon name="tag" :size="18" />
        <span v-if="!collapsed" class="whitespace-nowrap overflow-hidden">Categories</span>
        <span v-if="collapsed" class="nav-tooltip">Categories</span>
      </NuxtLink>
      <NuxtLink to="/admin/navigation" :class="navItemClass(isActive('/admin/navigation'))" :title="collapsed ? 'Navigation' : undefined">
        <AdminIcon name="menu" :size="18" />
        <span v-if="!collapsed" class="whitespace-nowrap overflow-hidden">Navigation</span>
        <span v-if="collapsed" class="nav-tooltip">Navigation</span>
      </NuxtLink>
      <NuxtLink to="/admin/media" :class="navItemClass(isActive('/admin/media'))" :title="collapsed ? 'Media' : undefined">
        <AdminIcon name="image" :size="18" />
        <span v-if="!collapsed" class="whitespace-nowrap overflow-hidden">Media</span>
        <span v-if="collapsed" class="nav-tooltip">Media</span>
      </NuxtLink>

      <!-- System -->
      <div v-if="!collapsed" class="section-label mx-1 mt-2">System</div>
      <div v-else class="my-2 border-t border-border/60 mx-3" />

      <NuxtLink to="/admin/settings" :class="navItemClass(isActive('/admin/settings'))" :title="collapsed ? 'Settings' : undefined">
        <AdminIcon name="settings" :size="18" />
        <span v-if="!collapsed" class="whitespace-nowrap overflow-hidden">Settings</span>
        <span v-if="collapsed" class="nav-tooltip">Settings</span>
      </NuxtLink>

    </nav>

    <!-- Footer -->
    <div class="shrink-0 border-t border-border">
      <div :class="['flex items-center gap-3 px-3 py-3 overflow-hidden', collapsed && 'justify-center']">
        <div class="w-8 h-8 rounded-full bg-surface flex items-center justify-center shrink-0 border border-border">
          <AdminIcon name="user" :size="15" class="text-muted" />
        </div>
        <div v-if="!collapsed" class="flex-1 min-w-0">
          <p class="text-xs font-medium text-ink truncate">Admin</p>
          <p class="text-[10px] text-muted truncate">oretto.com</p>
        </div>
      </div>

      <button
        type="button"
        :class="['flex w-full items-center gap-2.5 px-3 py-2.5 text-xs text-muted hover:text-red-600 hover:bg-red-50 transition-colors border-t border-border', collapsed ? 'justify-center' : '']"
        :title="collapsed ? 'Sign out' : undefined"
        @click="logout"
      >
        <AdminIcon name="logout" :size="16" />
        <span v-if="!collapsed" class="whitespace-nowrap">Sign out</span>
      </button>

      <button
        type="button"
        :class="['hidden lg:flex w-full items-center gap-2.5 px-3 py-2.5 text-xs text-muted hover:text-ink hover:bg-surface transition-colors border-t border-border', collapsed ? 'justify-center' : '']"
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

const open = reactive({
  clothing:   false,
  furniture:  false,
  experience: false,
})

// Auto-open the active group on mount
onMounted(() => {
  if (isActive('/admin/clothing'))   open.clothing   = true
  if (isActive('/admin/furniture'))  open.furniture  = true
  if (isActive('/admin/experience')) open.experience = true
})

function toggle_(group: keyof typeof open) {
  open[group] = !open[group]
}

async function logout() {
  await $fetch('/api/admin/auth/logout', { method: 'POST' })
  await navigateTo('/admin/login')
}

// CSS class helpers
function navItemClass(active: boolean) {
  return [
    'group relative flex items-center gap-2.5 mx-2 px-3 py-2 rounded-lg text-sm transition-colors',
    active ? 'bg-ink/[0.07] text-ink font-medium' : 'text-muted hover:text-ink hover:bg-ink/[0.04]',
    collapsed.value && 'justify-center',
  ]
}
function navGroupBtnClass(active: boolean) {
  return [
    'flex items-center gap-2.5 w-[calc(100%-16px)] mx-2 px-3 py-2 rounded-lg text-sm transition-colors',
    active ? 'text-ink' : 'text-muted hover:text-ink hover:bg-ink/[0.04]',
  ].join(' ')
}
function navSubItemClass(active: boolean) {
  return [
    'block px-3 py-1.5 text-sm rounded-lg transition-colors no-underline',
    active ? 'text-ink font-medium bg-ink/[0.06]' : 'text-muted hover:text-ink hover:bg-ink/[0.04]',
  ].join(' ')
}
function navIconClass(active: boolean) {
  return [
    'group relative flex items-center justify-center mx-2 px-3 py-2 rounded-lg text-sm transition-colors',
    active ? 'bg-ink/[0.07] text-ink font-medium' : 'text-muted hover:text-ink hover:bg-ink/[0.04]',
  ]
}
</script>

<style scoped>
.nav-tooltip {
  @apply absolute left-full ml-2.5 px-2 py-1 bg-ink text-white text-xs rounded-md whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50;
}
</style>
