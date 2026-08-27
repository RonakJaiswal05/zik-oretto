<template>
  <div>
    <AdminTabs v-model="activeTab" :tabs="tabs" />

    <!-- TAB: Basics -->
    <div v-show="activeTab === 'basics'" class="space-y-5">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <AdminSelect v-model="form.status" label="Status" id="status">
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </AdminSelect>
        <AdminSelect v-model="form.categoryId" label="Category" id="category" placeholder="No category">
          <option v-for="cat in clothingCategories" :key="cat.id" :value="String(cat.id)">
            {{ cat.name }}
          </option>
        </AdminSelect>
      </div>
      <AdminInput v-model="form.name" label="Product name" id="name" placeholder="e.g. Lace Ruffle Blouse" required />
      <AdminInput v-model="form.slug" label="Slug" id="slug" placeholder="lace-ruffle-blouse" required hint="URL identifier — auto-generated from name" @input="slugTouched = true" />
      <AdminInput v-model="form.collectionLabel" label="Collection label" id="collection" placeholder="e.g. SS25 · The Quiet Season" />
      <AdminInput v-model="form.description" label="Description" id="desc" placeholder="Describe the piece…" multiline :rows="4" />
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <AdminInput v-model="form.fabric" label="Fabric" id="fabric" placeholder="e.g. 100% Silk" />
        <AdminInput v-model="form.origin" label="Origin" id="origin" placeholder="e.g. Handwoven in Italy" />
      </div>
    </div>

    <!-- TAB: Colours -->
    <div v-show="activeTab === 'colours'" class="space-y-4">
      <div class="flex items-center justify-between mb-1">
        <p class="text-xs text-muted uppercase tracking-wider font-medium">Colour swatches</p>
        <AdminButton size="xs" variant="secondary" icon-left="plus" @click="addColour">Add colour</AdminButton>
      </div>
      <div v-if="form.colours.length === 0" class="py-10 text-center text-sm text-muted border border-dashed border-border rounded-xl">
        No colours added yet
      </div>
      <div v-for="(c, i) in form.colours" :key="i" class="flex items-center gap-3 p-3 bg-white border border-border rounded-xl">
        <div class="w-8 h-8 rounded-lg border border-border shrink-0" :style="{ background: c.hex || '#e5e5e3' }" />
        <AdminInput v-model="c.name" placeholder="Name (e.g. Ivory)" class="flex-1" />
        <div class="flex items-center gap-2 shrink-0">
          <input
            v-model="c.hex"
            type="color"
            class="w-9 h-9 rounded-lg border border-border cursor-pointer p-0.5"
            title="Pick colour"
          />
          <input v-model="c.hex" placeholder="#ffffff" class="w-24 h-9 px-2 text-xs font-mono border border-border rounded-lg focus:outline-none focus:border-ink" />
        </div>
        <button type="button" class="p-1.5 text-muted hover:text-red-500 transition-colors shrink-0" @click="form.colours.splice(i, 1)">
          <AdminIcon name="x" :size="15" />
        </button>
      </div>
    </div>

    <!-- TAB: Images -->
    <div v-show="activeTab === 'images'" class="space-y-6">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <AdminImageField v-model="form.listingImage" label="Product listing image" hint="Clean product shot used on collection/listing pages (recommended: 800×1000px)" />
        <AdminImageField v-model="form.listingLifestyleImage" label="Listing lifestyle image" hint="Lifestyle shot shown on hover on collection pages (recommended: 800×1000px)" />
      </div>
      <AdminImageField v-model="form.heroImage" label="Hero image" hint="Full-screen hero — use a tall portrait image (recommended: 1440×900px)" />
      <AdminVideoField
        v-model="form.heroVideo"
        label="Hero video URL"
        hint="Autoplays muted as background on the detail page. Hero image is used as poster while video loads."
        :poster="form.heroImage || undefined"
      />
      <AdminImageField v-model="form.mainImage" label="Main product image" hint="Shown beside the product description (recommended: 800×1000px)" />
    </div>

    <!-- TAB: Photo Gallery -->
    <div v-show="activeTab === 'gallery'" class="space-y-5">
      <p class="text-xs text-muted">Three images shown in the scrollable photo gallery section.</p>
      <div class="grid grid-cols-2 gap-4">
        <AdminInput v-model="form.galleryHeading" label="Heading (plain)" placeholder="e.g. Every angle," />
        <AdminInput v-model="form.gallerySubheading" label="Subheading (italic)" placeholder="e.g. intentional." />
      </div>
      <div v-for="(img, i) in form.photoGallery" :key="i" class="p-4 border border-border rounded-xl space-y-3">
        <p class="text-xs font-semibold text-ink uppercase tracking-wider">Photo {{ i + 1 }}</p>
        <AdminImageField v-model="img.src" label="Image URL" />
        <AdminInput v-model="img.label" label="Alt / label" :placeholder="`Photo ${i + 1} description`" />
      </div>
    </div>

    <!-- TAB: Material Gallery -->
    <div v-show="activeTab === 'materials'" class="space-y-5">
      <p class="text-xs text-muted">Five cards shown in the horizontal material gallery carousel.</p>
      <div v-for="(card, i) in form.materialGallery" :key="i" class="p-4 border border-border rounded-xl space-y-3">
        <p class="text-xs font-semibold text-ink uppercase tracking-wider">Card {{ i + 1 }}</p>
        <AdminImageField v-model="card.src" label="Image URL" />
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <AdminInput v-model="card.title" label="Title" placeholder="e.g. Mulberry Silk" />
          <AdminInput v-model="card.desc" label="Description" placeholder="e.g. Sourced from Como, Italy" />
        </div>
      </div>
    </div>

    <!-- TAB: Specs -->
    <div v-show="activeTab === 'specs'" class="space-y-4">
      <div class="flex items-center justify-between mb-1">
        <p class="text-xs text-muted uppercase tracking-wider font-medium">Spec rows</p>
        <AdminButton size="xs" variant="secondary" icon-left="plus" @click="addSpec">Add spec</AdminButton>
      </div>
      <div v-if="form.specs.length === 0" class="py-10 text-center text-sm text-muted border border-dashed border-border rounded-xl">
        No specs added yet
      </div>
      <div v-for="(s, i) in form.specs" :key="i" class="flex items-center gap-3">
        <AdminInput v-model="s.label" placeholder="Label (e.g. Fabric)" class="flex-1" />
        <AdminInput v-model="s.value" placeholder="Value (e.g. 100% Silk)" class="flex-1" />
        <button type="button" class="p-1.5 text-muted hover:text-red-500 transition-colors shrink-0" @click="form.specs.splice(i, 1)">
          <AdminIcon name="x" :size="15" />
        </button>
      </div>
    </div>

    <!-- TAB: Editorial -->
    <div v-show="activeTab === 'editorial'" class="space-y-5">
      <AdminImageField v-model="form.editorialImage" label="Editorial image" hint="Full-bleed image on the left (recommended: 900×1200px)" />
      <AdminInput v-model="form.editorialHeading" label="Heading" placeholder="e.g. Silk Drawstring Dress" />
      <AdminInput v-model="form.editorialBody" label="Body text" placeholder="Editorial copy…" multiline :rows="4" />
      <AdminInput v-model="form.editorialLink" label="Link URL" placeholder="e.g. /collections/silk" />
    </div>

    <!-- TAB: Craft -->
    <div v-show="activeTab === 'craft'" class="space-y-5">
      <AdminImageField v-model="form.craftImage" label="Craft background image" hint="Parallax full-screen background (recommended: 1920×1080px)" />
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <AdminInput v-model="form.craftLabel" label="Section label" placeholder="e.g. Behind the Piece" />
        <AdminInput v-model="form.craftHeading" label="Heading" placeholder="e.g. Before the seam, the intention." />
      </div>
      <AdminInput v-model="form.craftBody" label="Body text" placeholder="Craft story copy…" multiline :rows="4" />
      <AdminInput v-model="form.craftCta" label="CTA text" placeholder="e.g. Explore the collection" />
    </div>

    <!-- TAB: Related -->
    <div v-show="activeTab === 'related'" class="space-y-4">
      <p class="text-xs text-muted">Select up to 4 clothing products to show in the related section.</p>
      <div v-if="otherProducts.length === 0" class="py-10 text-center text-sm text-muted border border-dashed border-border rounded-xl">
        No other products yet — create more clothing pieces first.
      </div>
      <div v-else class="bg-white border border-border rounded-xl divide-y divide-border">
        <label
          v-for="p in otherProducts"
          :key="p.id"
          class="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-surface transition-colors"
        >
          <input
            type="checkbox"
            :value="p.id"
            v-model="form.relatedIds"
            :disabled="!form.relatedIds.includes(p.id) && form.relatedIds.length >= 4"
            class="w-4 h-4 rounded border-border accent-ink"
          />
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-ink truncate">{{ p.name }}</p>
            <p class="text-xs text-muted">{{ p.collectionLabel || p.slug }}</p>
          </div>
          <AdminBadge :variant="p.status === 'published' ? 'published' : 'draft'">{{ p.status }}</AdminBadge>
        </label>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Tab } from '~/components/ui/AdminTabs.vue'

interface Category { id: number; name: string }
interface ProductStub { id: number; name: string; slug: string; status: string; collectionLabel: string }

const props = defineProps<{
  initialData?: Record<string, any> | null
  productId?: number
}>()

// ─── Tabs ─────────────────────────────────────────────────────────────────────
const activeTab = ref('basics')
const tabs: Tab[] = [
  { key: 'basics',    label: 'Basics',           icon: 'layers' },
  { key: 'colours',   label: 'Colours',          icon: 'tag' },
  { key: 'images',    label: 'Images',           icon: 'image' },
  { key: 'gallery',   label: 'Photo Gallery',    icon: 'grid' },
  { key: 'materials', label: 'Material Gallery', icon: 'image-upload' },
  { key: 'specs',     label: 'Specs',            icon: 'list' },
  { key: 'editorial', label: 'Editorial',        icon: 'edit' },
  { key: 'craft',     label: 'Craft',            icon: 'layers' },
  { key: 'related',   label: 'Related',          icon: 'link' },
]

// ─── Supporting data ──────────────────────────────────────────────────────────
const { data: clothingCategories } = useAsyncData<Category[]>(
  'clothing-categories',
  () => $fetch('/api/admin/categories', { params: { type: 'clothing' } }),
  { default: () => [] }
)

const { data: allOtherProducts } = useAsyncData<ProductStub[]>(
  'other-clothing',
  () => $fetch('/api/admin/clothing'),
  { default: () => [] }
)

const otherProducts = computed(() =>
  (allOtherProducts.value ?? []).filter(p => p.id !== props.productId)
)

// ─── Form state ───────────────────────────────────────────────────────────────
const slugTouched = ref(false)

const form = reactive({
  name:             '',
  slug:             '',
  status:           'draft' as 'draft' | 'published',
  categoryId:       '',
  collectionLabel:  '',
  description:      '',
  fabric:           '',
  origin:           '',
  colours:          [] as { name: string; hex: string }[],
  listingImage:          '',
  listingLifestyleImage: '',
  heroImage:        '',
  heroVideo:        '',
  mainImage:        '',
  photoGallery:      [{ src: '', label: '' }, { src: '', label: '' }, { src: '', label: '' }] as { src: string; label: string }[],
  galleryHeading:    '',
  gallerySubheading: '',
  materialGallery:  Array.from({ length: 5 }, () => ({ src: '', title: '', desc: '' })) as { src: string; title: string; desc: string }[],
  specs:            [] as { label: string; value: string }[],
  editorialImage:   '',
  editorialHeading: '',
  editorialBody:    '',
  editorialLink:    '',
  craftImage:       '',
  craftLabel:       '',
  craftHeading:     '',
  craftBody:        '',
  craftCta:         '',
  relatedIds:       [] as number[],
})

// Populate when initialData arrives (edit mode)
watch(() => props.initialData, (d) => {
  if (!d) return
  slugTouched.value = true
  Object.assign(form, {
    name:             d.name            ?? '',
    slug:             d.slug            ?? '',
    status:           d.status          ?? 'draft',
    categoryId:       d.categoryId != null ? String(d.categoryId) : '',
    collectionLabel:  d.collectionLabel ?? '',
    description:      d.description     ?? '',
    fabric:           d.fabric          ?? '',
    origin:           d.origin          ?? '',
    colours:          Array.isArray(d.colours) ? d.colours : [],
    listingImage:          d.listingImage          ?? '',
    listingLifestyleImage: d.listingLifestyleImage ?? '',
    heroImage:        d.heroImage        ?? '',
    heroVideo:        d.heroVideo        ?? '',
    mainImage:        d.mainImage        ?? '',
    photoGallery:      d.photoGallery?.length
      ? d.photoGallery
      : [{ src: '', label: '' }, { src: '', label: '' }, { src: '', label: '' }],
    galleryHeading:    d.galleryHeading    ?? '',
    gallerySubheading: d.gallerySubheading ?? '',
    materialGallery:  d.materialGallery?.length
      ? d.materialGallery
      : Array.from({ length: 5 }, () => ({ src: '', title: '', desc: '' })),
    specs:            Array.isArray(d.specs)      ? d.specs      : [],
    editorialImage:   d.editorialImage   ?? '',
    editorialHeading: d.editorialHeading ?? '',
    editorialBody:    d.editorialBody    ?? '',
    editorialLink:    d.editorialLink    ?? '',
    craftImage:       d.craftImage       ?? '',
    craftLabel:       d.craftLabel       ?? '',
    craftHeading:     d.craftHeading     ?? '',
    craftBody:        d.craftBody        ?? '',
    craftCta:         d.craftCta         ?? '',
    relatedIds:       Array.isArray(d.relatedIds) ? d.relatedIds : [],
  })
}, { immediate: true })

// ─── Helpers ──────────────────────────────────────────────────────────────────
function slugify(s: string) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}

watch(() => form.name, (val) => { if (!slugTouched.value) form.slug = slugify(val) })

function addColour() { form.colours.push({ name: '', hex: '#000000' }) }
function addSpec()   { form.specs.push({ label: '', value: '' }) }

// ─── Expose getData() for parent to call on save ──────────────────────────────
function getData() {
  return {
    name:             form.name.trim(),
    slug:             form.slug.trim().toLowerCase(),
    status:           form.status,
    categoryId:       form.categoryId ? Number(form.categoryId) : null,
    collectionLabel:  form.collectionLabel.trim(),
    description:      form.description.trim(),
    fabric:           form.fabric.trim(),
    origin:           form.origin.trim(),
    colours:          form.colours.filter(c => c.name || c.hex),
    listingImage:          form.listingImage.trim()          || null,
    listingLifestyleImage: form.listingLifestyleImage.trim() || null,
    heroImage:        form.heroImage.trim() || null,
    heroVideo:        form.heroVideo.trim() || null,
    mainImage:        form.mainImage.trim() || null,
    photoGallery:      form.photoGallery,
    galleryHeading:    form.galleryHeading.trim(),
    gallerySubheading: form.gallerySubheading.trim(),
    materialGallery:   form.materialGallery,
    specs:            form.specs.filter(s => s.label),
    editorialImage:   form.editorialImage.trim()   || null,
    editorialHeading: form.editorialHeading.trim(),
    editorialBody:    form.editorialBody.trim(),
    editorialLink:    form.editorialLink.trim(),
    craftImage:       form.craftImage.trim()       || null,
    craftLabel:       form.craftLabel.trim(),
    craftHeading:     form.craftHeading.trim(),
    craftBody:        form.craftBody.trim(),
    craftCta:         form.craftCta.trim(),
    relatedIds:       form.relatedIds,
  }
}

defineExpose({ getData })
</script>
