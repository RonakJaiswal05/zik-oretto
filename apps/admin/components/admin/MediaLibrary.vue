<template>
  <div>
    <!-- Upload zone -->
    <div
      class="relative border-2 border-dashed rounded-2xl transition-colors mb-8"
      :class="isDragging ? 'border-ink bg-ink/5' : 'border-border bg-surface hover:border-ink/30'"
      @dragover.prevent="isDragging = true"
      @dragleave.prevent="isDragging = false"
      @drop.prevent="onDrop"
    >
      <input
        ref="fileInput"
        type="file"
        multiple
        accept="image/*,video/*"
        class="absolute inset-0 opacity-0 cursor-pointer"
        @change="onFilePick"
      />
      <div class="flex flex-col items-center justify-center py-10 gap-3 pointer-events-none select-none">
        <div class="w-12 h-12 rounded-xl bg-white border border-border flex items-center justify-center">
          <AdminIcon name="image-upload" :size="22" class="text-muted" />
        </div>
        <div class="text-center">
          <p class="text-sm font-medium text-ink">Drop files here or click to browse</p>
          <p class="text-xs text-muted mt-0.5">Images and videos — uploaded directly to B2</p>
        </div>
      </div>
    </div>

    <!-- Upload queue -->
    <div v-if="queue.length > 0" class="space-y-2 mb-8">
      <p class="text-xs font-semibold text-muted uppercase tracking-wider mb-3">Uploading</p>
      <div v-for="item in queue" :key="item.id" class="flex items-center gap-3 bg-white border border-border rounded-xl px-4 py-3">
        <div class="w-8 h-8 rounded-lg overflow-hidden bg-surface shrink-0">
          <img v-if="item.preview" :src="item.preview" class="w-full h-full object-cover" />
          <div v-else class="w-full h-full flex items-center justify-center">
            <AdminIcon name="image" :size="14" class="text-muted" />
          </div>
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-xs font-medium text-ink truncate">{{ item.file.name }}</p>
          <div class="mt-1.5 h-1 bg-surface rounded-full overflow-hidden">
            <div
              class="h-full rounded-full transition-all duration-300"
              :class="item.status === 'error' ? 'bg-red-500' : 'bg-ink'"
              :style="{ width: `${item.progress}%` }"
            />
          </div>
          <p v-if="item.status === 'error'" class="text-xs text-red-500 mt-1">{{ item.error }}</p>
        </div>
        <span class="text-xs text-muted shrink-0">{{ formatSize(item.file.size) }}</span>
      </div>
    </div>

    <!-- Search + filter -->
    <div v-if="allFiles.length > 0" class="flex items-center gap-3 mb-6">
      <AdminInput v-model="search" placeholder="Search files…" icon-left="search" class="flex-1 max-w-xs" />
      <p class="text-xs text-muted ml-auto">{{ filtered.length }} file{{ filtered.length !== 1 ? 's' : '' }}</p>
    </div>

    <!-- Grid -->
    <div v-if="pending" class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
      <div v-for="i in 12" :key="i" class="rounded-xl bg-neutral-100 animate-pulse aspect-square" />
    </div>

    <div v-else-if="filtered.length === 0" class="flex flex-col items-center justify-center py-20 text-center">
      <div class="w-14 h-14 rounded-2xl bg-surface border border-border flex items-center justify-center mb-4">
        <AdminIcon name="image" :size="24" class="text-muted" />
      </div>
      <p class="text-sm font-medium text-ink mb-1">{{ search ? 'No files match your search' : 'No files uploaded yet' }}</p>
      <p class="text-xs text-muted">Drop files above to get started.</p>
    </div>

    <div v-else class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
      <div
        v-for="f in filtered"
        :key="f.id"
        class="group relative rounded-xl overflow-hidden bg-surface border border-border cursor-pointer hover:border-ink/40 transition-colors aspect-square"
        :class="selected?.id === f.id ? 'ring-2 ring-ink' : ''"
        @click="$emit('pick', f)"
      >
        <!-- Image -->
        <img
          v-if="isImage(f.mimeType)"
          :src="f.b2Url"
          :alt="f.filename"
          class="w-full h-full object-cover block"
          loading="lazy"
        />

        <!-- Video placeholder -->
        <div v-else class="w-full h-full flex flex-col items-center justify-center gap-2 bg-neutral-900">
          <div class="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M5 3.5l8 4.5-8 4.5V3.5z" fill="white"/>
            </svg>
          </div>
          <p class="text-white/50 text-[10px] uppercase tracking-wider">Video</p>
        </div>

        <!-- Hover overlay -->
        <div class="absolute inset-0 bg-ink/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2.5">
          <p class="text-white text-xs font-medium truncate leading-tight">{{ f.filename }}</p>
          <p class="text-white/60 text-xs">{{ formatSize(f.size) }}</p>
          <div class="absolute top-2 right-2 flex gap-1">
            <button
              type="button"
              class="w-7 h-7 rounded-lg bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
              title="Preview"
              @click.stop="openPreview(f)"
            >
              <AdminIcon name="eye" :size="13" />
            </button>
            <button
              type="button"
              class="w-7 h-7 rounded-lg bg-red-500 hover:bg-red-600 text-white flex items-center justify-center transition-colors"
              title="Delete"
              @click.stop="confirmDelete(f)"
            >
              <AdminIcon name="trash" :size="13" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Lightbox -->
    <Teleport to="body">
      <Transition name="lightbox">
        <div
          v-if="previewFile"
          class="fixed inset-0 z-[200] flex items-center justify-center bg-black/90"
          @click.self="closePreview"
        >
          <!-- Close -->
          <button
            type="button"
            class="absolute top-5 right-5 w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            @click="closePreview"
          >
            <AdminIcon name="x" :size="18" />
          </button>

          <!-- Content -->
          <div class="max-w-5xl max-h-[88vh] w-full mx-6 flex flex-col items-center gap-4">
            <img
              v-if="isImage(previewFile.mimeType)"
              :src="previewFile.b2Url"
              :alt="previewFile.filename"
              class="max-h-[80vh] max-w-full object-contain rounded-xl shadow-2xl"
            />
            <video
              v-else
              :src="previewFile.b2Url"
              controls
              autoplay
              class="max-h-[80vh] max-w-full rounded-xl shadow-2xl bg-black"
            />
            <!-- Info bar -->
            <div class="flex items-center gap-4 text-white/60 text-xs">
              <span class="text-white font-medium">{{ previewFile.filename }}</span>
              <span>{{ formatSize(previewFile.size) }}</span>
              <a :href="previewFile.b2Url" target="_blank" class="hover:text-white transition-colors underline underline-offset-2">Open original</a>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>

    <!-- Delete modal -->
    <AdminModal v-model="deleteModalOpen" title="Delete file" size="sm">
      <p class="text-sm text-muted">
        <strong class="text-ink">{{ deleteTarget?.filename }}</strong> will be permanently removed from B2. This cannot be undone.
      </p>
      <template #footer>
        <AdminButton variant="secondary" @click="deleteModalOpen = false">Cancel</AdminButton>
        <AdminButton variant="danger" :loading="deleting" @click="doDelete">Delete</AdminButton>
      </template>
    </AdminModal>
  </div>
</template>

<script setup lang="ts">
export interface MediaFile {
  id:         number
  filename:   string
  b2Key:      string
  b2Url:      string
  size:       number
  mimeType:   string
  uploadedAt: string
}

interface QueueItem {
  id:       string
  file:     File
  preview:  string | null
  status:   'pending' | 'uploading' | 'done' | 'error'
  progress: number
  error:    string
}

const props = defineProps<{ selected?: MediaFile | null }>()
const emit  = defineEmits<{ pick: [f: MediaFile] }>()

const { success, error: toastError } = useToast()

const search     = ref('')
const isDragging = ref(false)
const fileInput  = ref<HTMLInputElement | null>(null)
const queue      = ref<QueueItem[]>([])

const { data: allFiles, pending, refresh } = await useAsyncData<MediaFile[]>(
  'media-list',
  () => $fetch('/api/admin/media'),
  { default: () => [] }
)

const filtered = computed(() => {
  const s = search.value.toLowerCase().trim()
  if (!s) return allFiles.value ?? []
  return (allFiles.value ?? []).filter(f => f.filename.toLowerCase().includes(s))
})

function isImage(mime: string) { return mime.startsWith('image/') }

function formatSize(bytes: number) {
  if (bytes < 1024)       return `${bytes} B`
  if (bytes < 1024 ** 2)  return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / 1024 ** 2).toFixed(1)} MB`
}

function onDrop(e: DragEvent) {
  isDragging.value = false
  const files = Array.from(e.dataTransfer?.files ?? [])
  if (files.length) uploadFiles(files)
}

function onFilePick(e: Event) {
  const files = Array.from((e.target as HTMLInputElement).files ?? [])
  if (files.length) uploadFiles(files)
  if (fileInput.value) fileInput.value.value = ''
}

async function uploadFiles(files: File[]) {
  const items: QueueItem[] = files.map(file => ({
    id:       Math.random().toString(36).slice(2),
    file,
    preview:  file.type.startsWith('image/') ? URL.createObjectURL(file) : null,
    status:   'pending',
    progress: 0,
    error:    '',
  }))
  queue.value.push(...items)

  for (const item of items) {
    item.status = 'uploading'
    try {
      // 1. Get presigned URL
      const { presignedUrl, key, publicUrl } = await $fetch<{
        presignedUrl: string
        key:          string
        publicUrl:    string
      }>('/api/admin/media/presign', {
        method: 'POST',
        body:   { filename: item.file.name, mimeType: item.file.type || 'application/octet-stream', size: item.file.size },
      })

      // 2. Upload directly to B2
      await uploadWithProgress(presignedUrl, item)

      // 3. Record in DB
      await $fetch('/api/admin/media', {
        method: 'POST',
        body:   {
          filename: item.file.name,
          b2Key:    key,
          b2Url:    publicUrl,
          size:     item.file.size,
          mimeType: item.file.type || 'application/octet-stream',
        },
      })

      item.status   = 'done'
      item.progress = 100
    } catch (e: any) {
      item.status = 'error'
      item.error  = e?.data?.message || e?.message || 'Upload failed'
      toastError(item.error)
    }
  }

  await refresh()
  // Remove completed items from queue after a moment
  setTimeout(() => {
    queue.value = queue.value.filter(i => i.status === 'error')
  }, 2000)
}

function uploadWithProgress(url: string, item: QueueItem): Promise<void> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open('PUT', url)
    xhr.setRequestHeader('Content-Type', item.file.type || 'application/octet-stream')
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) item.progress = Math.round((e.loaded / e.total) * 95)
    }
    xhr.onload  = () => xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error(`HTTP ${xhr.status}`))
    xhr.onerror = () => reject(new Error('Network error'))
    xhr.send(item.file)
  })
}

// Preview
const previewFile = ref<MediaFile | null>(null)
function openPreview(f: MediaFile) { previewFile.value = f }
function closePreview() { previewFile.value = null }

// Delete
const deleteModalOpen = ref(false)
const deleteTarget    = ref<MediaFile | null>(null)
const deleting        = ref(false)

function confirmDelete(f: MediaFile) { deleteTarget.value = f; deleteModalOpen.value = true }

async function doDelete() {
  if (!deleteTarget.value) return
  deleting.value = true
  try {
    await $fetch(`/api/admin/media/${deleteTarget.value.id}`, { method: 'DELETE' })
    success(`"${deleteTarget.value.filename}" deleted`)
    deleteModalOpen.value = false
    deleteTarget.value    = null
    await refresh()
  } catch (e: any) {
    toastError(e?.data?.message ?? 'Failed to delete')
  } finally {
    deleting.value = false
  }
}
</script>

<style scoped>
.lightbox-enter-active { transition: opacity 0.2s ease; }
.lightbox-leave-active { transition: opacity 0.15s ease; }
.lightbox-enter-from, .lightbox-leave-to { opacity: 0; }
</style>
