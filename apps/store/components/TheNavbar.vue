<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 w-full"
    :class="[
      scrolled || activeMenu
        ? 'bg-white border-b border-black/[0.06] shadow-[0_1px_24px_rgba(0,0,0,0.06)]'
        : darkTop
          ? 'bg-white border-b border-black/[0.06]'
          : 'bg-transparent border-b border-transparent'
    ]"
    :style="headerTransitionStyle"
    @mouseleave="scheduleClose"
  >

    <!-- ─── Bar ─── -->
    <div class="relative flex items-center justify-between px-5 md:px-[60px] h-[60px] md:h-[72px]">

      <!-- Left nav -->
      <nav class="hidden md:flex items-center gap-8">
        <template v-for="item in leftNav" :key="item.label">
          <NuxtLink
            :to="item.href"
            class="nav-link"
            :class="{ 'nav-link--active': activeMenu === item.mega && item.mega }"
            :style="navLinkStyle"
            @mouseenter="item.mega ? openMenu(item.mega) : closeMenu()"
          >
            {{ item.label }}
            <svg v-if="item.mega" width="8" height="5" viewBox="0 0 10 6" fill="none"
              class="nav-chevron" :class="{ 'nav-chevron--open': activeMenu === item.mega }">
              <path d="M1 1l4 4 4-4" stroke="currentColor" stroke-width="1.4"
                stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </NuxtLink>
        </template>
      </nav>

      <!-- Hamburger mobile -->
      <button class="md:hidden flex flex-col justify-center gap-[5px] w-6 h-6 p-3 -m-3 box-content"
        :class="(scrolled || darkTop || activeMenu) ? 'text-oretto-dark' : 'text-white'"
        aria-label="Menu" @click="mobileOpen = !mobileOpen">
        <span class="block h-px w-full bg-current transition-all duration-300 origin-center"
          :style="mobileOpen ? 'transform:translateY(7px) rotate(45deg)' : ''" />
        <span class="block h-px w-full bg-current transition-all duration-200"
          :style="mobileOpen ? 'opacity:0' : ''" />
        <span class="block h-px w-full bg-current transition-all duration-300 origin-center"
          :style="mobileOpen ? 'transform:translateY(-7px) rotate(-45deg)' : ''" />
      </button>

      <!-- Logo -->
      <NuxtLink to="/"
        class="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2"
        :class="(scrolled || darkTop || activeMenu) ? 'text-oretto-dark' : 'text-white'"
        :style="navLinkStyle.replace(/color:[^;]+;/,'')">
        <OrettoLogo class="h-[36px] md:h-[44px] w-auto" />
      </NuxtLink>

      <!-- Right nav -->
      <div class="hidden md:flex items-center gap-6" @mouseenter="closeMenu">
        <NuxtLink to="/contact" class="nav-link" :style="navLinkStyle">Contact Us</NuxtLink>
        <button class="icon-btn hover:opacity-50 transition-opacity duration-150"
          :class="(scrolled || darkTop || activeMenu) ? 'text-oretto-dark' : 'text-white'"
          aria-label="Search">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" stroke-width="1.3"/>
            <path d="M10.5 10.5L14 14" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
          </svg>
        </button>
        <button class="icon-btn hover:opacity-50 transition-opacity duration-150"
          :class="(scrolled || darkTop || activeMenu) ? 'text-oretto-dark' : 'text-white'"
          aria-label="Account">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="5.5" r="2.75" stroke="currentColor" stroke-width="1.3"/>
            <path d="M2 13.5c0-3.314 2.686-5 6-5s6 1.686 6 5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
          </svg>
        </button>
      </div>

      <!-- Mobile icons -->
      <div class="flex md:hidden items-center gap-4">
        <button class="icon-btn p-3 -m-3 box-content"
          :class="(scrolled || darkTop || activeMenu) ? 'text-oretto-dark' : 'text-white'"
          aria-label="Search">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" stroke-width="1.3"/>
            <path d="M10.5 10.5L14 14" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
    </div>

    <!-- ══════════════ MEGA MENU ══════════════ -->
    <Transition name="mega">
      <div v-if="activeMenu" class="mega-panel"
        @mouseenter="cancelClose" @mouseleave="scheduleClose">

        <!-- CLOTHING -->
        <template v-if="activeMenu === 'clothing'">
          <div class="mega-inner">

            <!-- Editorial -->
            <div class="m-editorial">
              <p class="m-eyebrow">{ Clothing }</p>
              <h2 class="m-title">
                Worn with<br>
                <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;">intention.</em>
              </h2>
              <p class="m-desc">Designed with restraint, shaped for the way you move.</p>
              <NuxtLink to="/clothing-collections" class="m-cta" @click="closeMenu">
                Browse all
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </NuxtLink>
            </div>

            <!-- Divider -->
            <div class="m-vr" />

            <!-- Columns -->
            <div class="m-cols">
              <div v-for="section in clothingNav?.sections" :key="section.label" class="m-col">
                <p class="m-col-head">{{ section.label }}</p>
                <ul class="m-links">
                  <li v-for="item in section.items" :key="item.label">
                    <NuxtLink :to="item.href || '#'" @click="closeMenu">{{ item.label }}</NuxtLink>
                  </li>
                </ul>
              </div>
            </div>

            <!-- Feature image -->
            <NuxtLink v-if="clothingNav?.featuredImage" :to="clothingNav.featuredHref || '/clothing-collections'" class="m-feature group" @click="closeMenu">
              <NuxtImg :src="clothingNav.featuredImage" :alt="clothingNav.featuredTitle || ''" loading="lazy"
                class="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"/>
              <div class="m-feature-overlay">
                <p v-if="clothingNav.featuredTag" class="m-feature-tag">{{ clothingNav.featuredTag }}</p>
                <p v-if="clothingNav.featuredTitle" class="m-feature-title">{{ clothingNav.featuredTitle }}</p>
              </div>
            </NuxtLink>

          </div>
        </template>

        <!-- ORETTO LIVING (interior design + furniture) -->
        <template v-if="activeMenu === 'living'">
          <div class="mega-inner">

            <!-- Editorial -->
            <div class="m-editorial">
              <h2 class="m-title">
                Every room,<br>
                <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;">considered.</em>
              </h2>
              <p class="m-desc">Interior design and furniture, designed as one.</p>
              <NuxtLink to="/oretto-living" class="m-cta" @click="closeMenu">
                Explore Oretto Living
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </NuxtLink>
            </div>

            <!-- Divider -->
            <div class="m-vr" />

            <!-- Columns -->
            <div class="m-cols">
              <div class="m-col">
                <p class="m-col-head">Oretto Living</p>
                <ul class="m-links">
                  <li v-for="item in livingLinks" :key="item.href">
                    <NuxtLink :to="item.href" @click="closeMenu">{{ item.label }}</NuxtLink>
                  </li>
                </ul>
              </div>
              <div v-for="section in furnitureNav?.sections" :key="section.label" class="m-col">
                <p class="m-col-head">{{ section.label }}</p>
                <ul class="m-links">
                  <li v-for="item in section.items" :key="item.label">
                    <NuxtLink :to="item.href || '#'" @click="closeMenu">{{ item.label }}</NuxtLink>
                  </li>
                </ul>
              </div>
            </div>

            <!-- Feature image -->
            <NuxtLink to="/interior-design" class="m-feature group" @click="closeMenu">
              <img src="/living/garden-villa-1-800.webp" alt="" loading="lazy" decoding="async"
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"/>
              <div class="m-feature-overlay">
                <p class="m-feature-tag">Interior Design</p>
                <p class="m-feature-title">A garden villa</p>
              </div>
            </NuxtLink>

          </div>
        </template>

      </div>
    </Transition>

    <!-- Mobile drawer -->
    <div class="md:hidden overflow-hidden transition-all duration-500"
      :style="mobileOpen ? 'max-height:360px;opacity:1' : 'max-height:0;opacity:0'"
      :class="(scrolled || darkTop) ? 'bg-white' : 'bg-black/90'"
      style="backdrop-filter:blur(12px);">
      <nav class="flex flex-col px-5 py-3 gap-0 border-t"
        :style="scrolled ? 'border-color:rgba(0,0,0,0.06)' : 'border-color:rgba(255,255,255,0.08)'">
        <NuxtLink v-for="item in [...leftNav, { label:'Contact Us', href:'/contact', mega:null }]"
          :key="item.label" :to="item.href"
          class="text-[12px] uppercase tracking-[0.14em] py-[14px] block"
          :style="(scrolled || darkTop) ? 'color:#111111;' : 'color:rgba(255,255,255,0.85);'"
          @click="mobileOpen = false">{{ item.label }}</NuxtLink>
      </nav>
    </div>

  </header>
</template>

<script setup lang="ts">
const props = defineProps<{ darkTop?: boolean }>()
const { darkTop = false } = toRefs(props)

const leftNav = [
  { label: 'Clothing',   href: '/clothing',   mega: 'clothing'  },
  { label: 'Oretto Living', href: '/oretto-living', mega: 'living' },
  { label: 'Experience', href: '/experience', mega: null        },
  { label: 'About',      href: '/about',      mega: null        },
]

// First column of the Oretto Living menu; furniture sections from the admin follow it
const livingLinks = [
  { label: 'Overview',        href: '/oretto-living' },
  { label: 'Interior Design', href: '/interior-design' },
  { label: 'Furniture',       href: '/furniture' },
  { label: 'All Pieces',      href: '/furniture-collections' },
]

interface NavItem    { label: string; href: string }
interface NavSection { label: string; items: NavItem[] }
interface NavMenu {
  sections:      NavSection[]
  featuredImage: string | null
  featuredTag:   string | null
  featuredTitle: string | null
  featuredHref:  string | null
}

const [{ data: clothingNav }, { data: furnitureNav }] = await Promise.all([
  useAsyncData<NavMenu>('nav-clothing',  () => $fetch('/api/nav/clothing')),
  useAsyncData<NavMenu>('nav-furniture', () => $fetch('/api/nav/furniture')),
])

const scrolled    = ref(false)
const mobileOpen  = ref(false)
const activeMenu  = ref<string | null>(null)
let closeTimer: ReturnType<typeof setTimeout> | null = null

// Background turns white instantly with mega open — no lag behind the panel
const headerTransitionStyle = computed(() =>
  activeMenu.value
    ? 'transition: background-color 0ms, border-color 0ms, box-shadow 200ms ease;'
    : 'transition: background-color 320ms ease, border-color 320ms ease, box-shadow 320ms ease;'
)

const navLinkStyle = computed(() => {
  const dark = scrolled.value || darkTop.value || !!activeMenu.value
  const t    = activeMenu.value ? '0ms' : '320ms ease'
  return `color:${dark ? '#111' : 'white'};transition:color ${t};`
})

function openMenu(key: string) {
  if (closeTimer) { clearTimeout(closeTimer); closeTimer = null }
  activeMenu.value = key
}
function closeMenu() {
  if (closeTimer) { clearTimeout(closeTimer); closeTimer = null }
  activeMenu.value = null
}
function scheduleClose() {
  closeTimer = setTimeout(() => { activeMenu.value = null }, 160)
}
function cancelClose() {
  if (closeTimer) { clearTimeout(closeTimer); closeTimer = null }
}

function onScroll() { scrolled.value = window.scrollY > 60 }
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.icon-btn {
  width: 20px; height: 20px;
  display: flex; align-items: center; justify-content: center;
}

/* ─── Nav links ─── */
.nav-link {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.11em;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  position: relative;
  padding-bottom: 3px;
}
.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0; left: 0; right: 0;
  height: 1px;
  background: currentColor;
  opacity: 0.35;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.28s cubic-bezier(0.16,1,0.3,1);
}
.nav-link:hover::after,
.nav-link--active::after { transform: scaleX(1); }

.nav-chevron {
  opacity: 0.38;
  flex-shrink: 0;
  transition: transform 0.28s cubic-bezier(0.16,1,0.3,1), opacity 0.2s;
}
.nav-chevron--open { transform: rotate(180deg); opacity: 0.65; }

/* ══════════════ MEGA PANEL ══════════════ */
.mega-panel {
  position: absolute;
  top: 100%; left: 0; right: 0;
  background: #fff;
  border-top: 1px solid rgba(17,17,17,0.06);
  box-shadow: 0 32px 80px rgba(0,0,0,0.09), 0 4px 20px rgba(0,0,0,0.04);
}

.mega-inner {
  display: flex;
  align-items: stretch;
  gap: 0;
  padding: 40px 60px 44px;
  min-height: 340px;
}

/* ─── Editorial ─── */
.m-editorial {
  flex: 0 0 200px;
  padding-right: 48px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}

.m-eyebrow {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 9px;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: rgba(17,17,17,0.25);
  margin-bottom: 18px;
}

.m-title {
  font-family: 'Instrument Sans', sans-serif;
  font-weight: 400;
  font-size: 26px;
  letter-spacing: -0.04em;
  line-height: 1.12;
  color: #111;
  margin-bottom: 14px;
}

.m-desc {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 11.5px;
  color: rgba(17,17,17,0.38);
  line-height: 1.8;
  letter-spacing: -0.01em;
  margin-bottom: 28px;
  flex: 1;
}

.m-cta {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-family: 'Instrument Sans', sans-serif;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: #111;
  text-decoration: none;
  width: fit-content;
  position: relative;
  padding-bottom: 3px;
  transition: opacity 0.2s;
}
.m-cta::after {
  content: '';
  position: absolute;
  bottom: 0; left: 0; right: 0;
  height: 1px;
  background: #111;
  opacity: 0.2;
}
.m-cta:hover { opacity: 0.5; }

/* ─── Vertical rule ─── */
.m-vr {
  flex: 0 0 1px;
  background: rgba(17,17,17,0.07);
  margin-right: 44px;
  align-self: stretch;
}

/* ─── Columns ─── */
.m-cols {
  flex: 1;
  display: flex;
  gap: 0;
  align-items: flex-start;
}

.m-col {
  flex: 1;
  padding-right: 32px;
}

.m-col-head {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 9px;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: rgba(17,17,17,0.28);
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(17,17,17,0.07);
}

.m-links {
  list-style: none;
  padding: 0; margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.m-links a {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 13px;
  color: rgba(17,17,17,0.5);
  text-decoration: none;
  letter-spacing: -0.01em;
  transition: color 0.18s;
  display: inline-block;
  position: relative;
}
.m-links a::after {
  content: '';
  position: absolute;
  bottom: -1px; left: 0;
  width: 100%; height: 1px;
  background: #111;
  opacity: 0.2;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.24s cubic-bezier(0.16,1,0.3,1);
}
.m-links a:hover { color: #111; }
.m-links a:hover::after { transform: scaleX(1); }

/* ─── Feature image ─── */
.m-feature {
  flex: 0 0 155px;
  margin-left: 44px;
  display: block;
  position: relative;
  overflow: hidden;
  border-radius: 3px;
  text-decoration: none;
  align-self: stretch;
}

.m-feature-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top,
    rgba(0,0,0,0.62) 0%,
    rgba(0,0,0,0.06) 52%,
    transparent 100%
  );
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 20px 18px;
}

.m-feature-tag {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 8.5px;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: rgba(255,255,255,0.55);
  margin-bottom: 6px;
}

.m-feature-title {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 15px;
  font-weight: 400;
  color: #fff;
  letter-spacing: -0.025em;
  line-height: 1.25;
}

/* ─── Transition ─── */
.mega-enter-active {
  transition: opacity 0.22s ease, transform 0.3s cubic-bezier(0.16,1,0.3,1);
}
.mega-leave-active {
  transition: opacity 0.15s ease, transform 0.18s ease;
}
.mega-enter-from { opacity: 0; transform: translateY(-8px); }
.mega-leave-to   { opacity: 0; transform: translateY(-4px); }

/* mobile-type */
@media (max-width: 767px) {
  /* ─── Nav links ─── */
.nav-link { font-size: 12px; }
  .m-eyebrow { font-size: 11px; }
  .m-desc { font-size: 12px; }
  .m-cta { font-size: 11px; }
  .m-col-head { font-size: 11px; }
}
</style>
