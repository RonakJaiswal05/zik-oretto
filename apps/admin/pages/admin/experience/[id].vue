<template>
  <NuxtLayout
    name="admin"
    :title="isNew ? 'New experience' : (form?.title || 'Experience')"
    :breadcrumbs="[{ label: 'Experience', href: '/admin/experience' }, { label: isNew ? 'New' : (form?.title || '…') }]"
  >
    <template #topbar-actions>
      <AdminButton variant="ghost" @click="navigateTo('/admin/experience')">Cancel</AdminButton>
      <AdminButton icon-left="check" :loading="saving" @click="save">{{ isNew ? 'Create' : 'Save changes' }}</AdminButton>
    </template>

    <div v-if="pending && !form" class="space-y-4">
      <div v-for="i in 6" :key="i" class="h-14 bg-neutral-100 rounded-xl animate-pulse" />
    </div>

    <div v-else-if="form" class="max-w-2xl space-y-6">

      <!-- Basics -->
      <div class="border border-border rounded-xl overflow-hidden">
        <div class="px-5 py-4 bg-surface border-b border-border">
          <p class="text-[10px] uppercase tracking-wider text-muted font-medium">Basics</p>
        </div>
        <div class="p-5 space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <AdminInput v-model="form.title" label="Title" placeholder="The Showroom Tour" />
            <AdminInput v-model="form.category" label="Category label" placeholder="e.g. In-Store" />
          </div>
          <AdminInput v-model="form.subtitle" label="Subtitle (Playfair Display italic)" placeholder="e.g. A way of thinking." />
          <div>
            <AdminInput v-model="form.slug" label="Slug" placeholder="auto-generated from title" />
            <p class="text-[10px] text-muted mt-1">URL: /experience/{{ form.slug || '…' }}</p>
          </div>
        </div>
      </div>

      <!-- Hero image -->
      <div class="border border-border rounded-xl overflow-hidden">
        <div class="px-5 py-4 bg-surface border-b border-border">
          <p class="text-[10px] uppercase tracking-wider text-muted font-medium">Hero image</p>
          <p class="text-xs text-muted mt-0.5">Full-screen image shown on the experience detail page</p>
        </div>
        <div class="p-5">
          <AdminImageField v-model="form.image" label="Image" />
        </div>
      </div>

      <!-- Hotspots -->
      <div class="border border-border rounded-xl overflow-hidden">
        <div class="px-5 py-4 bg-surface border-b border-border">
          <p class="text-[10px] uppercase tracking-wider text-muted font-medium">Product hotspots</p>
          <p class="text-xs text-muted mt-0.5">Click the image to place a hotspot. Visitors tap the dot to see the linked product.</p>
        </div>
        <div class="p-5 space-y-4">

          <!-- Visual placer -->
          <div
            v-if="form.image"
            class="relative w-full rounded-xl overflow-hidden bg-neutral-100 select-none"
            style="aspect-ratio:16/9;cursor:crosshair;"
            @click="placeHotspot"
          >
            <img :src="form.image" class="w-full h-full object-cover pointer-events-none" draggable="false" />
            <div class="absolute inset-0 bg-black/10 pointer-events-none" />
            <div
              v-for="(spot, i) in form.hotspots"
              :key="i"
              class="absolute w-6 h-6 rounded-full bg-white border-2 border-white shadow-lg -translate-x-1/2 -translate-y-1/2 flex items-center justify-center text-[9px] font-bold text-ink pointer-events-none"
              :style="{ left: spot.x, top: spot.y }"
            >{{ i + 1 }}</div>
            <p class="absolute bottom-2 right-3 text-white/60 text-[10px] pointer-events-none select-none">Click to place hotspot</p>
          </div>
          <p v-else class="text-xs text-muted bg-surface rounded-xl px-4 py-3 border border-border">Set a hero image above to enable visual hotspot placement.</p>

          <!-- Hotspot cards -->
          <div
            v-for="(spot, i) in form.hotspots"
            :key="i"
            class="border border-border rounded-xl overflow-hidden"
          >
            <div class="flex items-center gap-3 px-4 py-3 bg-surface border-b border-border">
              <span class="w-5 h-5 rounded-full bg-ink text-white text-[10px] flex items-center justify-center font-medium flex-shrink-0">{{ i + 1 }}</span>
              <span class="text-[10px] uppercase tracking-wider text-muted font-medium flex-1">
                Hotspot {{ i + 1 }}
                <span v-if="resolvedName(spot)" class="normal-case text-ink ml-1">— {{ resolvedName(spot) }}</span>
              </span>
              <button
                type="button"
                class="w-7 h-7 flex items-center justify-center rounded-lg border border-border text-muted hover:text-red-500 hover:border-red-300 transition-colors"
                @click="form.hotspots.splice(i, 1)"
              >
                <AdminIcon name="x" :size="12" />
              </button>
            </div>
            <div class="p-4 space-y-3">
              <!-- Position -->
              <div class="grid grid-cols-2 gap-3">
                <AdminInput v-model="spot.x" label="X position" placeholder="e.g. 36%" />
                <AdminInput v-model="spot.y" label="Y position" placeholder="e.g. 54%" />
              </div>
              <p class="text-[10px] text-muted -mt-1">% from left / top (or click the image above to set automatically)</p>

              <!-- Product picker -->
              <div class="border border-border rounded-lg overflow-hidden">
                <div class="px-3 py-2 bg-surface border-b border-border">
                  <p class="text-[10px] uppercase tracking-wider text-muted font-medium">Linked product</p>
                </div>
                <div class="p-3 space-y-2">
                  <!-- Type selector -->
                  <div>
                    <label class="block text-xs font-medium text-ink mb-1">Category</label>
                    <select
                      v-model="spot.productType"
                      class="w-full h-9 px-2.5 text-sm border border-border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-ink/20"
                      @change="spot.productId = undefined"
                    >
                      <option value="">— select —</option>
                      <option value="clothing">Clothing</option>
                      <option value="furniture">Furniture</option>
                    </select>
                  </div>

                  <!-- Product picker with search + thumbnails -->
                  <div v-if="spot.productType">
                    <label class="block text-xs font-medium text-ink mb-1">Product</label>
                    <AdminProductPicker
                      v-model="spot.productId"
                      :products="productsFor(spot.productType)"
                    />
                  </div>
                  <p v-else class="text-xs text-muted">Select a category first</p>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            class="flex items-center gap-2 text-sm text-muted hover:text-ink transition-colors border border-dashed border-border rounded-xl px-4 py-3.5 w-full justify-center"
            @click="addHotspot"
          >
            <AdminIcon name="plus" :size="15" /> Add hotspot
          </button>
        </div>
      </div>

    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

const route   = useRoute()
const id      = route.params.id as string
const isNew   = id === 'new'
const { success, error: toastError } = useToast()
const headers = useRequestHeaders(['cookie'])

interface Product { id: number; name: string; mainImage: string | null }
interface Hotspot {
  x:            string
  y:            string
  productType?: 'clothing' | 'furniture' | ''
  productId?:   number
}
interface ExperienceForm {
  title:    string
  slug:     string
  category: string
  subtitle: string
  image:    string
  hotspots: Hotspot[]
}

const pending  = ref(!isNew)
const saving   = ref(false)
const form     = ref<ExperienceForm>({ title: '', slug: '', category: '', subtitle: '', image: '', hotspots: [] })
const clothing = ref<Product[]>([])
const furniture = ref<Product[]>([])

// Load products + experience data in parallel
const [clothingRes, furnitureRes] = await Promise.all([
  $fetch<any[]>('/api/admin/clothing', { headers }),
  $fetch<any[]>('/api/admin/furniture', { headers }),
])
clothing.value  = clothingRes.map(p => ({ id: p.id, name: p.name, mainImage: p.mainImage ?? p.heroImage ?? null }))
furniture.value = furnitureRes.map(p => ({ id: p.id, name: p.name, mainImage: p.mainImage ?? p.heroImage ?? null }))

if (!isNew) {
  const data = await $fetch<any>(`/api/admin/experiences/${id}`, { headers })
  form.value = {
    title:    data.title    ?? '',
    slug:     data.slug     ?? '',
    category: data.category ?? '',
    subtitle: data.subtitle ?? '',
    image:    data.image    ?? '',
    hotspots: (data.hotspots ?? []).map((h: any) => ({
      x:           h.x ?? '50%',
      y:           h.y ?? '50%',
      productType: h.productType ?? '',
      productId:   h.productId   ?? undefined,
    })),
  }
  pending.value = false
}

watch(() => form.value.title, (val) => {
  if (!isNew) return
  form.value.slug = val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
})

function productsFor(type: string | undefined): Product[] {
  if (type === 'clothing')  return clothing.value
  if (type === 'furniture') return furniture.value
  return []
}

function resolvedName(spot: Hotspot): string {
  if (!spot.productId || !spot.productType) return ''
  return productsFor(spot.productType).find(p => p.id === Number(spot.productId))?.name ?? ''
}

function addHotspot() {
  form.value.hotspots.push({ x: '50%', y: '50%', productType: '', productId: undefined })
}

function placeHotspot(e: MouseEvent) {
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
  const x = Math.round(((e.clientX - rect.left)  / rect.width)  * 100)
  const y = Math.round(((e.clientY - rect.top)   / rect.height) * 100)
  form.value.hotspots.push({ x: `${x}%`, y: `${y}%`, productType: '', productId: undefined })
}

async function save() {
  if (!form.value.title) { toastError('Title is required'); return }
  saving.value = true
  try {
    const body = {
      ...form.value,
      hotspots: form.value.hotspots.map(h => ({
        x:           h.x,
        y:           h.y,
        productType: h.productType || undefined,
        productId:   h.productId   ? Number(h.productId) : undefined,
      })),
    }
    if (isNew) {
      const created = await $fetch<any>('/api/admin/experiences', { method: 'POST', body })
      success('Experience created')
      await navigateTo(`/admin/experience/${created.id}`)
    } else {
      await $fetch(`/api/admin/experiences/${id}`, { method: 'PUT', body })
      success('Saved')
    }
  } catch (e: any) {
    toastError(e?.data?.message ?? 'Failed to save')
  } finally {
    saving.value = false
  }
}
</script>
