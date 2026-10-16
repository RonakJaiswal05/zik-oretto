<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div
        v-if="isOpen"
        class="fixed inset-0 z-[9998] flex items-center justify-center px-5"
        style="background:rgba(17,17,17,0.55);"
        @click.self="handleClose"
      >
        <div class="relative w-full bg-white rounded-2xl overflow-hidden" style="max-width:440px;">
          <button
            type="button"
            class="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-oretto-ink/50 hover:text-oretto-ink hover:bg-black/5 transition-colors duration-200 z-10"
            aria-label="Close"
            @click="handleClose"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
            </svg>
          </button>

          <div class="p-8 md:p-9">
            <template v-if="status !== 'success'">
              <p class="label-xs text-oretto-ink/40 mb-2">{ {{ context }} }</p>
              <h3 style="font-family:'Instrument Sans',sans-serif;font-weight:400;font-size:28px;letter-spacing:-0.03em;line-height:1.1;color:#111;margin-bottom:8px;">
                Book a <em style="font-family:'Playfair Display',serif;font-style:italic;">consultation</em>
              </h3>
              <p style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:rgba(17,17,17,0.45);line-height:1.6;margin-bottom:28px;">
                Leave your details and our team will reach out shortly.
              </p>

              <form class="space-y-5" @submit.prevent="submit">
                <div>
                  <label class="modal-label">Name *</label>
                  <input v-model="form.name" type="text" required class="modal-input" placeholder="Your full name" />
                </div>
                <div>
                  <label class="modal-label">Phone Number *</label>
                  <input v-model="form.phone" type="tel" required class="modal-input" placeholder="+1 (555) 123-4567" />
                </div>
                <div>
                  <label class="modal-label">Email *</label>
                  <input v-model="form.email" type="email" required class="modal-input" placeholder="you@email.com" />
                </div>

                <button type="submit" class="cta-pill-dark w-full justify-center" :disabled="sending" style="margin-top:8px;">
                  {{ sending ? 'Sending…' : 'Request Consultation' }}
                </button>

                <p v-if="status === 'error'" style="font-family:'Instrument Sans',sans-serif;font-size:12px;color:#b3392c;">
                  {{ errorMessage }}
                </p>
              </form>
            </template>

            <template v-else>
              <div class="py-6 text-center">
                <div class="w-12 h-12 rounded-full bg-oretto-ink/5 flex items-center justify-center mx-auto mb-5">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M3 10.5l4.5 4.5L17 5" stroke="#111" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
                <h3 style="font-family:'Instrument Sans',sans-serif;font-weight:400;font-size:24px;letter-spacing:-0.03em;color:#111;margin-bottom:10px;">
                  Thank you for <em style="font-family:'Playfair Display',serif;font-style:italic;">contacting us.</em>
                </h3>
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
</template>

<script setup lang="ts">
const { isOpen, context, close } = useConsultationModal()

const form = reactive({ name: '', phone: '', email: '' })
const sending      = ref(false)
const status       = ref<'idle' | 'success' | 'error'>('idle')
const errorMessage = ref('')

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
    form.name = ''; form.phone = ''; form.email = ''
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
