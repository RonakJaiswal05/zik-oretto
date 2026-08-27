<template>
  <NuxtLayout name="admin" title="Homepage" :breadcrumbs="[{ label: 'Pages' }, { label: 'Homepage' }]">
    <template #topbar-actions>
      <AdminButton icon-left="check" :loading="saving" @click="save">Save changes</AdminButton>
    </template>

    <!-- Tabs -->
    <div class="flex items-center gap-1 border-b border-border mb-7">
      <button
        v-for="t in tabs"
        :key="t.key"
        type="button"
        :class="[
          'px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors',
          activeTab === t.key ? 'border-ink text-ink' : 'border-transparent text-muted hover:text-ink',
        ]"
        @click="switchTab(t.key)"
      >
        {{ t.label }}
      </button>
    </div>

    <div v-if="pending" class="space-y-4">
      <div v-for="i in 5" :key="i" class="h-14 bg-neutral-100 rounded-xl animate-pulse" />
    </div>

    <!-- ── HERO TAB ── -->
    <template v-else-if="activeTab === 'hero' && heroForm">
      <div class="max-w-2xl space-y-4">

        <!-- Slide cards -->
        <div
          v-for="(slide, i) in heroForm.slides"
          :key="i"
          class="border border-border rounded-xl overflow-hidden"
        >
          <!-- Slide header -->
          <div class="flex items-center gap-3 px-4 py-3 bg-surface border-b border-border">
            <span class="text-[10px] uppercase tracking-wider text-muted font-medium">Slide {{ i + 1 }}</span>
            <!-- Image / Video toggle -->
            <div class="flex rounded-lg border border-border overflow-hidden text-xs">
              <button
                type="button"
                :class="['px-3 py-1 transition-colors', slide.type === 'image' ? 'bg-ink text-white' : 'bg-white text-muted hover:text-ink']"
                @click="slide.type = 'image'"
              >Image</button>
              <button
                type="button"
                :class="['px-3 py-1 transition-colors', slide.type === 'video' ? 'bg-ink text-white' : 'bg-white text-muted hover:text-ink']"
                @click="slide.type = 'video'"
              >Video</button>
            </div>
            <button
              v-if="heroForm.slides.length > 1"
              type="button"
              class="ml-auto w-7 h-7 flex items-center justify-center rounded-lg border border-border text-muted hover:text-red-500 hover:border-red-300 transition-colors"
              @click="heroForm.slides.splice(i, 1)"
              title="Remove slide"
            >
              <AdminIcon name="x" :size="12" />
            </button>
          </div>

          <div class="p-5 space-y-5">
            <!-- Media fields -->
            <div class="space-y-3">
              <p class="text-[10px] uppercase tracking-wider text-muted font-medium">Media</p>
              <template v-if="slide.type === 'video'">
                <AdminVideoField v-model="slide.src" label="Video (MP4)" hint="Main video source" />
                <AdminImageField v-model="slide.poster" label="Poster image" hint="Shown while video loads" />
                <AdminInput v-model="slide.webmSrc" label="WebM source (optional)" placeholder="/video.webm or https://…" />
              </template>
              <template v-else>
                <AdminImageField v-model="slide.src" label="Image" />
                <AdminInput v-model="slide.alt" label="Alt text" placeholder="Describe the image" />
              </template>
            </div>

            <!-- Copy -->
            <div class="space-y-3 border-t border-border pt-5">
              <p class="text-[10px] uppercase tracking-wider text-muted font-medium">Content</p>
              <AdminInput v-model="slide.label" label="Eyebrow label" placeholder="e.g. New Collection — Spring 2026" />
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <AdminInput v-model="slide.headingMain" label="Heading — Instrument Sans" placeholder="e.g. Quiet luxury," />
                  <p class="text-[10px] text-muted mt-1">Regular weight, displayed first</p>
                </div>
                <div>
                  <AdminInput v-model="slide.headingItalic" label="Heading — Playfair Display" placeholder="e.g. enduring form." />
                  <p class="text-[10px] text-muted mt-1">Italic serif, displayed on second line</p>
                </div>
              </div>
            </div>

            <!-- CTA -->
            <div class="space-y-3 border-t border-border pt-5">
              <p class="text-[10px] uppercase tracking-wider text-muted font-medium">Button</p>
              <AdminInput v-model="slide.ctaText" label="Button label" placeholder="e.g. Explore Collection" />

              <!-- Two-level category picker -->
              <div class="grid grid-cols-2 gap-3">
                <!-- Level 1: menu type -->
                <div>
                  <label class="block text-xs font-medium text-ink mb-1.5">Links to</label>
                  <select
                    v-model="slide.ctaMenu"
                    class="w-full h-10 px-3 text-sm border border-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-ink/20"
                    @change="slide.ctaCategory = ''"
                  >
                    <option value="">— none —</option>
                    <option value="clothing">Clothing</option>
                    <option value="furniture">Furniture</option>
                  </select>
                </div>

                <!-- Level 2: sub-category -->
                <div>
                  <label class="block text-xs font-medium text-ink mb-1.5">Sub-category</label>
                  <select
                    v-model="slide.ctaCategory"
                    :disabled="!slide.ctaMenu"
                    class="w-full h-10 px-3 text-sm border border-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-ink/20 disabled:opacity-40"
                  >
                    <option value="">All {{ slide.ctaMenu || 'products' }}</option>
                    <option
                      v-for="cat in categoriesFor(slide.ctaMenu)"
                      :key="cat.id"
                      :value="cat.slug"
                    >
                      {{ cat.name }}
                    </option>
                  </select>
                </div>
              </div>

              <!-- Resolved URL preview -->
              <p v-if="slide.ctaMenu" class="text-[11px] text-muted">
                Resolves to:
                <code class="bg-neutral-100 px-1 rounded">{{ resolveHref(slide) }}</code>
              </p>
            </div>
          </div>
        </div>

        <!-- Add slide -->
        <button
          type="button"
          class="flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors border border-dashed border-border rounded-xl px-4 py-3.5 w-full justify-center"
          @click="addSlide"
        >
          <AdminIcon name="plus" :size="15" /> Add slide
        </button>
      </div>
    </template>

    <!-- ── CARD TABS (card-clothing / card-furniture) ── -->
    <div v-else-if="activeTab.startsWith('card-') && cardForm" class="max-w-2xl space-y-5">
      <!-- Live preview -->
      <div v-if="cardForm.image" class="relative rounded-xl overflow-hidden h-52 bg-surface border border-border">
        <img :src="cardForm.image" class="w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent flex flex-col justify-end p-6">
          <p class="text-white font-light tracking-tight" style="font-size:28px;line-height:1.1;">
            {{ cardForm.headingPlain }}&nbsp;<em style="font-family:'Playfair Display',serif;font-style:italic;">{{ cardForm.headingItalic }}</em>
          </p>
          <p class="text-white/70 text-xs mt-1.5 max-w-xs line-clamp-2">{{ cardForm.body }}</p>
          <span class="mt-3 text-[10px] uppercase tracking-widest text-white border-b border-white/40 self-start pb-0.5">{{ cardForm.cta }}</span>
        </div>
      </div>

      <AdminImageField v-model="cardForm.image" label="Card image" hint="Tall portrait crop recommended (700×960px min)" />
      <div class="grid grid-cols-2 gap-4">
        <div>
          <AdminInput v-model="cardForm.headingPlain" label="Heading — Instrument Sans" placeholder="e.g. Effortless" />
          <p class="text-[10px] text-muted mt-1">Regular weight</p>
        </div>
        <div>
          <AdminInput v-model="cardForm.headingItalic" label="Heading — Playfair Display" placeholder="e.g. Dressing" />
          <p class="text-[10px] text-muted mt-1">Italic serif, shown after first word</p>
        </div>
      </div>
      <div>
        <label class="block text-xs font-medium text-ink mb-1.5">Body text</label>
        <textarea
          v-model="cardForm.body"
          rows="3"
          class="w-full px-3 py-2.5 text-sm border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ink/20 resize-none"
          placeholder="Description shown below the heading…"
        />
      </div>
      <div class="grid grid-cols-2 gap-4">
        <AdminInput v-model="cardForm.cta" label="Button label" placeholder="e.g. Explore Clothing" />
        <AdminInput v-model="cardForm.href" label="Link URL" placeholder="e.g. /clothing-collections" />
      </div>
    </div>

    <!-- ── PORTFOLIO TAB ── -->
    <template v-else-if="activeTab === 'portfolio' && portfolioForm">
      <div class="max-w-2xl space-y-4">
        <p class="text-xs text-muted">
          Heading shown above the homepage Portfolio strip. That section always pulls the
          latest published furniture and clothing products automatically — nothing else to
          configure here.
        </p>
        <div class="grid grid-cols-2 gap-4">
          <div>
            <AdminInput v-model="portfolioForm.headingMain" label="Heading — Instrument Sans" placeholder="e.g. Selected" />
            <p class="text-[10px] text-muted mt-1">Regular weight, displayed first</p>
          </div>
          <div>
            <AdminInput v-model="portfolioForm.headingItalic" label="Heading — Playfair Display" placeholder="e.g. Pieces." />
            <p class="text-[10px] text-muted mt-1">Italic serif, displayed after</p>
          </div>
        </div>
        <p class="text-lg" style="font-family:'Instrument Sans',sans-serif;">
          {{ portfolioForm.headingMain }} <em style="font-family:'Playfair Display',serif;font-style:italic;">{{ portfolioForm.headingItalic }}</em>
        </p>
      </div>
    </template>

    <!-- ── PANEL TABS (furniture / clothing) ── -->
    <div v-else-if="(activeTab === 'furniture' || activeTab === 'clothing') && panelForm" class="max-w-2xl space-y-5">

      <!-- Preview strip -->
      <div v-if="panelForm.image" class="relative rounded-xl overflow-hidden h-48 bg-surface border border-border">
        <img :src="panelForm.image" class="w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent flex flex-col items-center justify-center text-center px-6">
          <p class="text-white text-2xl font-light tracking-tight">
            {{ panelForm.headingMain }}<em class="italic" style="font-family:'Playfair Display',serif">{{ panelForm.headingItalic }}</em>
          </p>
          <p class="text-white/70 text-xs uppercase tracking-widest mt-2 border-b border-white/40 pb-0.5">{{ panelForm.buttonLabel }}</p>
        </div>
      </div>

      <AdminImageField v-model="panelForm.image" label="Panel image" hint="Full-height image — portrait ratio recommended (min 900×1100px)" />
      <div class="grid grid-cols-2 gap-4">
        <div>
          <AdminInput v-model="panelForm.headingMain" label="Heading (Instrument Sans)" placeholder="e.g. Sculpted Living, " />
          <p class="text-[10px] text-muted mt-1">Regular weight, sans-serif</p>
        </div>
        <div>
          <AdminInput v-model="panelForm.headingItalic" label="Heading (Playfair Display)" placeholder="e.g. Quiet Luxury" />
          <p class="text-[10px] text-muted mt-1">Italic serif</p>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-4">
        <AdminInput v-model="panelForm.buttonLabel" label="Button label" placeholder="e.g. View Lookbook" />
        <AdminInput v-model="panelForm.href" label="Link URL" placeholder="e.g. /furniture-collections" />
      </div>

      <div class="border-t border-border pt-5 space-y-3">
        <p class="text-[10px] uppercase tracking-wider text-muted font-medium">Collection page banner</p>
        <AdminImageField v-model="panelForm.bannerImage" label="Banner image" hint="Full-width banner at the top of the /furniture-collections or /clothing-collections listing page" />
      </div>

      <div class="border-t border-border pt-5 space-y-3">
        <p class="text-[10px] uppercase tracking-wider text-muted font-medium">Landing page hero video</p>
        <AdminVideoField v-model="panelForm.heroVideo" label="Hero video" hint="Background video on the /furniture or /clothing landing page hero (falls back to the default static video if empty)" />
      </div>
    </div>

  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

interface Category { id: number; name: string; slug: string; type: string }

interface Slide {
  type:          'image' | 'video'
  src:           string
  webmSrc?:      string
  poster?:       string
  alt?:          string
  label?:        string
  headingMain?:  string
  headingItalic?: string
  ctaText?:      string
  ctaMenu?:      'clothing' | 'furniture' | ''
  ctaCategory?:  string
}
interface HeroForm  { slides: Slide[] }
interface PanelForm { image: string; headingMain: string; headingItalic: string; buttonLabel: string; href: string; bannerImage: string; heroVideo: string }
interface PortfolioForm { headingMain: string; headingItalic: string }
interface CardForm  { image: string; headingPlain: string; headingItalic: string; body: string; cta: string; href: string }

const { success, error: toastError } = useToast()
const headers = useRequestHeaders(['cookie'])

const tabs = [
  { key: 'hero',              label: 'Hero slider'      },
  { key: 'portfolio',         label: 'Portfolio'        },
  { key: 'furniture',         label: 'Furniture panel'  },
  { key: 'clothing',          label: 'Clothing panel'   },
  { key: 'card-clothing',     label: 'Clothing Collection Card'  },
  { key: 'card-furniture',    label: 'Furniture Collection Card' },
]
const activeTab  = ref('hero')
const saving     = ref(false)
const heroForm   = ref<HeroForm | null>(null)
const panelForm  = ref<PanelForm | null>(null)
const portfolioForm = ref<PortfolioForm | null>(null)
const cardForm   = ref<CardForm | null>(null)
const pending    = ref(true)
const allCategories = ref<Category[]>([])

function categoriesFor(menu: string | undefined) {
  if (!menu) return []
  return allCategories.value.filter(c => c.type === menu)
}

function resolveHref(slide: Slide) {
  if (!slide.ctaMenu) return ''
  const base = `/${slide.ctaMenu}-collections`
  return slide.ctaCategory ? `${base}?category=${slide.ctaCategory}` : base
}

async function loadTab(tab: string) {
  pending.value = true
  try {
    if (tab === 'portfolio') {
      const d = await $fetch<any>('/api/admin/pages/portfolio', { headers })
      portfolioForm.value = {
        headingMain:   d.headingMain   ?? '',
        headingItalic: d.headingItalic ?? '',
      }
    } else if (tab === 'hero') {
      const [heroData, cats] = await Promise.all([
        $fetch<any>('/api/admin/pages/hero', { headers }),
        $fetch<Category[]>('/api/admin/categories', { headers }),
      ])
      heroForm.value = {
        slides: (heroData.slides ?? []).map((s: any) => ({
          type:          s.type ?? 'image',
          src:           s.src ?? '',
          webmSrc:       s.webmSrc ?? '',
          poster:        s.poster ?? '',
          alt:           s.alt ?? '',
          label:         s.label ?? '',
          headingMain:   s.headingMain ?? '',
          headingItalic: s.headingItalic ?? '',
          ctaText:       s.ctaText ?? '',
          ctaMenu:       s.ctaMenu ?? '',
          ctaCategory:   s.ctaCategory ?? '',
        })),
      }
      allCategories.value = cats
    } else if (tab === 'furniture' || tab === 'clothing') {
      const d = await $fetch<any>(`/api/admin/pages/collection-panels/${tab}`, { headers })
      panelForm.value = {
        image:         d.image         ?? '',
        headingMain:   d.headingMain   ?? '',
        headingItalic: d.headingItalic ?? '',
        buttonLabel:   d.buttonLabel   ?? '',
        href:          d.href          ?? '',
        bannerImage:   d.bannerImage   ?? '',
        heroVideo:     d.heroVideo     ?? '',
      }
    } else {
      // card-clothing or card-furniture
      const type = tab.replace('card-', '')
      const d = await $fetch<any>(`/api/admin/pages/editorial-cards/${type}`, { headers })
      cardForm.value = {
        image:         d.image         ?? '',
        headingPlain:  d.headingPlain  ?? '',
        headingItalic: d.headingItalic ?? '',
        body:          d.body          ?? '',
        cta:           d.cta           ?? '',
        href:          d.href          ?? '',
      }
    }
  } finally {
    pending.value = false
  }
}

await loadTab('hero')

async function switchTab(key: string) {
  activeTab.value = key
  await loadTab(key)
}

function addSlide() {
  heroForm.value?.slides.push({
    type: 'image', src: '', alt: '',
    label: '', headingMain: '', headingItalic: '',
    ctaText: '', ctaMenu: '', ctaCategory: '',
  })
}

async function save() {
  saving.value = true
  try {
    if (activeTab.value === 'hero' && heroForm.value) {
      await $fetch('/api/admin/pages/hero', { method: 'PUT', body: heroForm.value })
    } else if (activeTab.value === 'portfolio' && portfolioForm.value) {
      await $fetch('/api/admin/pages/portfolio', { method: 'PUT', body: portfolioForm.value })
    } else if ((activeTab.value === 'furniture' || activeTab.value === 'clothing') && panelForm.value) {
      await $fetch(`/api/admin/pages/collection-panels/${activeTab.value}`, { method: 'PUT', body: panelForm.value })
    } else if (activeTab.value.startsWith('card-') && cardForm.value) {
      const type = activeTab.value.replace('card-', '')
      await $fetch(`/api/admin/pages/editorial-cards/${type}`, { method: 'PUT', body: cardForm.value })
    }
    success('Saved')
  } catch (e: any) {
    toastError(e?.data?.message ?? 'Failed to save')
  } finally {
    saving.value = false
  }
}
</script>
