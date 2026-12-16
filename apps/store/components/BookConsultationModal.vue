<template>
  <!-- Browser only: a server-rendered teleport to <body> breaks hydration -->
  <ClientOnly>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div
        v-if="isOpen"
        class="fixed inset-0 z-[9998] flex items-center justify-center px-5"
        style="background:rgba(17,17,17,0.55);"
        @mousedown.self="pressedBackdrop = true"
        @click.self="pressedBackdrop && handleClose(); pressedBackdrop = false"
      >
        <div
          ref="dialogEl"
          class="relative w-full bg-white rounded-2xl overflow-y-auto"
          style="max-width:440px;max-height:calc(100svh - 32px);overscroll-behavior:contain;"
          role="dialog"
          aria-modal="true"
          aria-labelledby="consult-title"
          tabindex="-1"
          data-lenis-prevent
          @mousedown="pressedBackdrop = false"
        >
          <button
            type="button"
            class="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-oretto-ink/50 hover:text-oretto-ink hover:bg-black/5 transition-colors duration-200 z-10"
            aria-label="Close"
            ref="closeBtn"
            @click="handleClose"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
            </svg>
          </button>

          <div class="p-8 md:p-9">
            <template v-if="status !== 'success'">
              <h2 id="consult-title" style="font-family:'Instrument Sans',sans-serif;font-weight:400;font-size:28px;letter-spacing:-0.03em;line-height:1.1;color:#111;margin-bottom:8px;">
                Book a <em style="font-family:'Playfair Display',serif;font-style:italic;">consultation</em>
              </h2>
              <p style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:rgba(17,17,17,0.45);line-height:1.6;margin-bottom:28px;">
                Leave your details and our team will reach out shortly.
              </p>

              <form class="space-y-5" @submit.prevent="submit">
                <div>
                  <label for="consult-name" class="modal-label">Name *</label>
                  <input id="consult-name" v-model="form.name" type="text" name="name" autocomplete="name" required class="modal-input" placeholder="Your full name" />
                </div>
                <div>
                  <label for="consult-phone" class="modal-label">Phone Number *</label>
                  <input id="consult-phone" v-model="form.phone" type="tel" name="phone" autocomplete="tel" required class="modal-input" placeholder="+91 98765 43210" />
                </div>
                <div>
                  <label for="consult-email" class="modal-label">Email *</label>
                  <input id="consult-email" v-model="form.email" type="email" name="email" autocomplete="email" spellcheck="false" required class="modal-input" placeholder="you@email.com" />
                </div>
                <div>
                  <label for="consult-message" class="modal-label">About your space (optional)</label>
                  <textarea id="consult-message" v-model="form.message" name="message" rows="2" class="modal-input resize-none" placeholder="A home, a room, a piece you have in mind" />
                </div>

                <button type="submit" class="cta-pill-dark w-full justify-center" :disabled="sending" style="margin-top:8px;">
                  {{ sending ? 'Sending…' : 'Request Consultation' }}
                </button>

                <p v-if="status === 'error'" role="alert" style="font-family:'Instrument Sans',sans-serif;font-size:12px;color:#b3392c;">
                  {{ errorMessage }}
                </p>

                <p v-if="whatsappHref" style="font-family:'Instrument Sans',sans-serif;font-size:12px;color:rgba(17,17,17,0.55);text-align:center;">
                  Prefer to chat?
                  <a :href="whatsappHref" target="_blank" rel="noopener" class="underline underline-offset-4 decoration-oretto-ink/25 hover:decoration-oretto-ink text-oretto-ink">Message us on WhatsApp</a>
                </p>
              </form>
            </template>

            <template v-else>
              <div class="py-6 text-center">
                <div class="w-12 h-12 rounded-full bg-oretto-ink/5 flex items-center justify-center mx-auto mb-5">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M3 10.5l4.5 4.5L17 5" stroke="#111" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
                <h2 ref="thanksEl" tabindex="-1" style="outline:none;font-family:'Instrument Sans',sans-serif;font-weight:400;font-size:24px;letter-spacing:-0.03em;color:#111;margin-bottom:10px;">
                  Thank you for <em style="font-family:'Playfair Display',serif;font-style:italic;">contacting us.</em>
                </h2>
                <p style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:rgba(17,17,17,0.5);line-height:1.7;max-width:300px;margin:0 auto;">
                  Your booking request has been received. Our team will reach out to you shortly.
                </p>
                <button type="button" class="cta-pill border border-oretto-ink/20 text-oretto-ink hover:bg-oretto-dark hover:text-white hover:border-oretto-dark transition-all duration-200 mt-7" @click="handleClose">
                  Close
                </button>
              </div>
            </template>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
  </ClientOnly>
</template>

<script setup lang="ts">
const { isOpen, context, close } = useConsultationModal()
const whatsappHref = await useWhatsappHref()
const closeBtn     = ref<HTMLButtonElement | null>(null)

const form = reactive({ name: '', phone: '', email: '', message: '' })

const dialogEl        = ref<HTMLElement | null>(null)
const pressedBackdrop = ref(false)

// Esc closes from anywhere; Tab stays inside the dialog
function onDocKey(e: KeyboardEvent) {
  if (e.key === 'Escape') { e.preventDefault(); handleClose(); return }
  if (e.key !== 'Tab' || !dialogEl.value) return
  const items = Array.from(dialogEl.value.querySelectorAll<HTMLElement>('button, a[href], input, textarea'))
    .filter(el => !el.hasAttribute('disabled'))
  if (!items.length) return
  const first = items[0], last = items[items.length - 1]
  if (e.shiftKey && (document.activeElement === first || document.activeElement === dialogEl.value)) { e.preventDefault(); last.focus() }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
}

// Focus moves in on open and back on close; the page behind stops scrolling
let opener: HTMLElement | null = null
watch(isOpen, async (openNow) => {
  const lenis = (window as any).__lenis
  if (openNow) {
    opener = document.activeElement as HTMLElement | null
    document.documentElement.style.overflow = 'hidden'
    lenis?.stop()
    document.addEventListener('keydown', onDocKey)
    await nextTick()
    closeBtn.value?.focus()
  } else {
    document.documentElement.style.overflow = ''
    lenis?.start()
    document.removeEventListener('keydown', onDocKey)
    opener?.focus()
    opener = null
  }
})
onUnmounted(() => document.removeEventListener('keydown', onDocKey))

const sending      = ref(false)
const status       = ref<'idle' | 'success' | 'error'>('idle')
const errorMessage = ref('')

// After a successful send, move focus to the thank-you heading so it is announced
const thanksEl = ref<HTMLElement | null>(null)
watch(() => status.value, async (s) => {
  if (s === 'success') { await nextTick(); thanksEl.value?.focus() }
})

async function submit() {
  if (sending.value) return
  sending.value = true
  status.value = 'idle'
  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: {
        type:  context.value || 'Consultation Request',
        name:  form.name,
        phone: form.phone,
        email: form.email,
        message: form.message,
      },
    })
    status.value = 'success'
  } catch (e: any) {
    status.value = 'error'
    errorMessage.value = e?.data?.message ?? 'Something went wrong — please try again.'
  } finally {
    sending.value = false
  }
}

function handleClose() {
  close()
  // Reset for next open, after the closing transition finishes
  setTimeout(() => {
    status.value = 'idle'
    errorMessage.value = ''
    form.name = ''; form.phone = ''; form.email = ''; form.message = ''
  }, 300)
}
</script>

<style scoped>
.modal-label {
  display: block;
  font-family: 'Instrument Sans', sans-serif;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.13em;
  color: rgba(17,17,17,0.4);
  margin-bottom: 8px;
}
.modal-input {
  width: 100%;
  border: none;
  border-bottom: 1px solid rgba(17,17,17,0.15);
  padding: 8px 0;
  font-family: 'Instrument Sans', sans-serif;
  font-size: 14px;
  color: #111;
  background: transparent;
  outline: none;
  transition: border-color 0.2s;
}
.modal-input:focus { border-bottom-color: rgba(17,17,17,0.6); }
.modal-input::placeholder { color: rgba(17,17,17,0.25); }

.cta-pill-dark:disabled { opacity: 0.5; cursor: not-allowed; }

.modal-fade-enter-active, .modal-fade-leave-active { transition: opacity 0.25s ease; }
.modal-fade-enter-from, .modal-fade-leave-to { opacity: 0; }

/* mobile-type */
@media (max-width: 767px) {
  .modal-label { font-size: 11px; }
}
</style>
