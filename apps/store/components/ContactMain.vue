<template>
  <section ref="sectionEl" class="w-full bg-white">

    <!-- ── Heading ── -->
    <div
      class="text-center pt-20 md:pt-24 pb-12 md:pb-16 px-5"
      style="opacity:0;transform:translateY(14px);transition:opacity 0.8s ease 0.05s,transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.05s;"
      :style="visible ? { opacity:'1', transform:'translateY(0)' } : {}"
    >
      <h2 style="font-weight:400;letter-spacing:-0.04em;line-height:1.08;color:#111;font-size:clamp(30px,3.4vw,50px);margin-bottom:14px;">
        <span style="font-family:'Instrument Sans',sans-serif;">May we </span>
        <em style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;">help you?</em>
      </h2>
      <p style="font-family:'Instrument Sans',sans-serif;font-size:13px;color:rgba(17,17,17,0.4);letter-spacing:-0.01em;line-height:1.6;">
        Our Customer Care team will be happy to assist with your enquiries.
      </p>
    </div>

    <!-- Full-width divider -->
    <div style="border-top:1px solid rgba(17,17,17,0.08);margin:0 60px;" />

    <!-- ── Two columns ── -->
    <div
      class="two-col"
      style="opacity:0;transform:translateY(18px);transition:opacity 0.9s ease 0.12s,transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.12s;"
      :style="visible ? { opacity:'1', transform:'translateY(0)' } : {}"
    >

      <!-- LEFT — Form -->
      <div class="contact-left">

        <form @submit.prevent="submit" class="contact-form">

          <!-- Row 1: Type + Title -->
          <div class="field-row">
            <div class="field">
              <label class="fl">Type of Request *</label>
              <div style="position:relative;">
                <select v-model="form.type" class="fi">
                  <option value="" disabled>Select...</option>
                  <option>Order Inquiry</option>
                  <option>Product Information</option>
                  <option>Returns &amp; Exchanges</option>
                  <option>Styling Advice</option>
                  <option>Partnership</option>
                  <option>Other</option>
                </select>
                <svg style="position:absolute;right:0;top:50%;transform:translateY(-50%);width:10px;height:10px;pointer-events:none;color:rgba(17,17,17,0.3);" viewBox="0 0 10 10" fill="none">
                  <path d="M2 3.5l3 3 3-3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
            </div>
            <div class="field">
              <label class="fl">Title</label>
              <div style="position:relative;">
                <select v-model="form.title" class="fi">
                  <option value="" disabled>Select...</option>
                  <option>Mr.</option>
                  <option>Ms.</option>
                  <option>Mrs.</option>
                  <option>Dr.</option>
                  <option>Prefer not to say</option>
                </select>
                <svg style="position:absolute;right:0;top:50%;transform:translateY(-50%);width:10px;height:10px;pointer-events:none;color:rgba(17,17,17,0.3);" viewBox="0 0 10 10" fill="none">
                  <path d="M2 3.5l3 3 3-3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
            </div>
          </div>

          <!-- Row 2: First + Last name -->
          <div class="field-row">
            <div class="field">
              <label class="fl">First Name *</label>
              <input v-model="form.firstName" type="text" class="fi" />
            </div>
            <div class="field">
              <label class="fl">Last Name *</label>
              <input v-model="form.lastName" type="text" class="fi" />
            </div>
          </div>

          <!-- Row 3: Email + Phone -->
          <div class="field-row">
            <div class="field">
              <label class="fl">Email *</label>
              <input v-model="form.email" type="email" class="fi" />
            </div>
            <div class="field">
              <label class="fl">Phone</label>
              <input v-model="form.phone" type="tel" class="fi" />
            </div>
          </div>

          <!-- Row 4: Language (half width) -->
          <div class="field" style="max-width:50%;">
            <label class="fl">Language *</label>
            <div style="position:relative;">
              <select v-model="form.language" class="fi">
                <option>English</option>
                <option>French</option>
                <option>Arabic</option>
                <option>Spanish</option>
                <option>German</option>
              </select>
              <svg style="position:absolute;right:0;top:50%;transform:translateY(-50%);width:10px;height:10px;pointer-events:none;color:rgba(17,17,17,0.3);" viewBox="0 0 10 10" fill="none">
                <path d="M2 3.5l3 3 3-3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
          </div>

          <!-- Row 5: Message -->
          <div class="field">
            <label class="fl">Message</label>
            <textarea v-model="form.message" class="fi" style="resize:none;height:120px;padding-top:12px;" placeholder="Write your message here..." />
          </div>

          <!-- Privacy + Submit -->
          <div style="display:flex;flex-direction:column;gap:20px;padding-top:8px;">
            <p style="font-family:'Instrument Sans',sans-serif;font-size:11px;color:rgba(17,17,17,0.35);line-height:1.7;">
              By submitting you agree to our
              <a href="#" style="text-decoration:underline;text-underline-offset:3px;">Privacy Policy</a>
              and <a href="#" style="text-decoration:underline;text-underline-offset:3px;">all related terms</a>.
            </p>
            <button type="submit" class="cta-pill-dark" style="align-self:flex-start;" :disabled="sending">
              {{ sending ? 'Sending…' : 'Submit a Request' }}
              <svg style="width:11px;height:11px;flex-shrink:0;" viewBox="0 0 12 12" fill="none">
                <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>

            <p v-if="status === 'success'" style="font-family:'Instrument Sans',sans-serif;font-size:12px;color:#2f7a3d;">
              Thanks — your message has been sent. We'll be in touch shortly.
            </p>
            <p v-if="status === 'error'" style="font-family:'Instrument Sans',sans-serif;font-size:12px;color:#b3392c;">
              {{ errorMessage }}
            </p>
          </div>

        </form>
      </div>

      <!-- RIGHT — Channels -->
      <div class="contact-right">

        <!-- WhatsApp -->
        <div v-if="settings.whatsapp" class="channel">
          <div class="channel-head">
            <svg style="width:15px;height:15px;flex-shrink:0;opacity:0.45;" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.983-1.424A9.953 9.953 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a7.95 7.95 0 01-4.073-1.117l-.29-.174-3.007.859.844-3.088-.19-.3A7.96 7.96 0 014 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8zm4.406-5.943c-.242-.121-1.43-.707-1.651-.787-.222-.08-.383-.121-.545.121-.161.242-.625.787-.765.949-.14.161-.282.18-.524.06-.242-.12-1.022-.377-1.947-1.202-.72-.643-1.206-1.437-1.347-1.679-.14-.242-.015-.373.106-.493.109-.109.242-.282.363-.423.121-.14.161-.242.242-.403.08-.161.04-.302-.02-.423-.06-.12-.544-1.313-.745-1.798-.196-.471-.395-.407-.544-.414l-.463-.008c-.161 0-.423.06-.645.302-.222.242-.847.828-.847 2.019 0 1.19.867 2.34.987 2.502.12.161 1.706 2.604 4.133 3.651.578.25 1.029.398 1.38.51.58.184 1.108.158 1.525.096.465-.069 1.43-.585 1.631-1.15.2-.564.2-1.047.14-1.149-.06-.1-.222-.161-.464-.282z"/>
            </svg>
            <p class="label-xs text-oretto-ink/40">WhatsApp</p>
          </div>
          <p class="channel-body">Our Customer Service is available Monday through Friday from 9AM to 6PM.</p>
          <a :href="`https://wa.me/${settings.whatsapp.replace(/\D/g,'')}`" target="_blank" class="cta-pill-dark">
            Send Us a Message
          </a>
        </div>

        <div v-if="settings.whatsapp" class="channel-divider" />

        <!-- Email -->
        <div class="channel">
          <div class="channel-head">
            <svg style="width:14px;height:14px;flex-shrink:0;opacity:0.45;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
              <path d="M22 6l-10 7L2 6"/>
            </svg>
            <p class="label-xs text-oretto-ink/40">Email</p>
          </div>
          <p class="channel-body">Prefer to write to us directly? We typically respond within one business day.</p>
          <a href="mailto:hello@oretto.com" class="cta-pill border border-oretto-ink/20 text-oretto-dark hover:bg-oretto-dark hover:text-white transition-all duration-200 inline-flex">
            hello@oretto.com
          </a>
        </div>

        <div class="channel-divider" />

        <!-- Phone -->
        <div v-if="settings.phone" class="channel">
          <div class="channel-head">
            <svg style="width:14px;height:14px;flex-shrink:0;opacity:0.45;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.68A2 2 0 012 .82h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7a2 2 0 011.72 2.03z"/>
            </svg>
            <p class="label-xs text-oretto-ink/40">Telephone Support</p>
          </div>
          <p class="channel-body">Available Monday–Friday 9AM–6:30PM and Saturday 9:30AM–5:30PM EST / GMT+2. Response times may vary by office.</p>
          <a :href="`tel:${settings.phone.replace(/\s/g,'')}`" class="cta-pill border border-oretto-ink/20 text-oretto-dark hover:bg-oretto-dark hover:text-white transition-all duration-200 inline-flex">
            Call Us — {{ settings.phone }}
          </a>
        </div>

        <!-- Email -->
        <div v-if="settings.email" class="channel">
          <div class="channel-head">
            <svg style="width:14px;height:14px;flex-shrink:0;opacity:0.45;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
            </svg>
            <p class="label-xs text-oretto-ink/40">Email</p>
          </div>
          <a :href="`mailto:${settings.email}`" class="cta-pill border border-oretto-ink/20 text-oretto-dark hover:bg-oretto-dark hover:text-white transition-all duration-200 inline-flex">
            {{ settings.email }}
          </a>
        </div>

        <div v-if="settings.address" class="channel-divider" />

        <!-- Visit -->
        <div v-if="settings.address" class="channel">
          <p class="label-xs text-oretto-ink/40 mb-4">{ Visit Us }</p>
          <p class="channel-body" style="margin-bottom:0;">
            {{ settings.address }}<br v-if="settings.addressHours"/>
            {{ settings.addressHours }}
          </p>
        </div>

      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
const sectionEl = ref<HTMLElement | null>(null)
const visible   = ref(false)

const { data: settingsData } = await useAsyncData('site-contact', () =>
  $fetch<{ email: string; phone: string; whatsapp: string; address: string; addressHours: string }>(
    '/api/settings/contact'
  )
)
const settings = computed(() => settingsData.value ?? { email: '', phone: '', whatsapp: '', address: '', addressHours: '' })

const form = reactive({
  type: '', title: '', firstName: '', lastName: '',
  email: '', phone: '', language: 'English', message: '',
})

const sending      = ref(false)
const status       = ref<'idle' | 'success' | 'error'>('idle')
const errorMessage = ref('')

async function submit() {
  if (sending.value) return
  sending.value = true
  status.value = 'idle'
  try {
    await $fetch('/api/contact', { method: 'POST', body: form })
    status.value = 'success'
    Object.assign(form, {
      type: '', title: '', firstName: '', lastName: '',
      email: '', phone: '', language: 'English', message: '',
    })
  } catch (e: any) {
    status.value = 'error'
    errorMessage.value = e?.data?.message ?? 'Something went wrong — please try again.'
  } finally {
    sending.value = false
  }
}

onMounted(() => {
  const obs = new IntersectionObserver(
    ([e]) => { if (e.isIntersecting) { visible.value = true; obs.disconnect() } },
    { threshold: 0.04 }
  )
  if (sectionEl.value) obs.observe(sectionEl.value)
})
</script>

<style scoped>
/* ── Layout ── */
.two-col {
  display: flex;
  flex-direction: column;
  gap: 64px;
  padding: 64px 60px 96px;
}
@media (min-width: 768px) {
  .two-col { flex-direction: row; gap: 80px; }
}

.contact-left  { flex: none; width: 100%; }
.contact-right { flex: none; width: 100%; }
@media (min-width: 768px) {
  .contact-left  { width: 55%; }
  .contact-right { width: 34%; padding-top: 4px; }
}

/* ── Form ── */
.contact-form { display: flex; flex-direction: column; gap: 36px; }

.field-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
}
@media (max-width: 640px) {
  .field-row { grid-template-columns: 1fr; }
}

.field { display: flex; flex-direction: column; }

/* Label */
.fl {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.13em;
  color: rgba(17,17,17,0.38);
  margin-bottom: 10px;
}

/* Input / select / textarea */
.fi {
  width: 100%;
  border: none;
  border-bottom: 1px solid rgba(17,17,17,0.1);
  padding: 10px 0;
  font-family: 'Instrument Sans', sans-serif;
  font-size: 14px;
  color: #111;
  background: transparent;
  outline: none;
  appearance: none;
  -webkit-appearance: none;
  letter-spacing: -0.01em;
  transition: border-color 0.2s;
}
.fi:focus { border-bottom-color: rgba(17,17,17,0.5); }
.fi::placeholder { color: rgba(17,17,17,0.18); }

/* ── Right channel blocks ── */
.channel { display: flex; flex-direction: column; gap: 16px; }

.channel-head {
  display: flex;
  align-items: center;
  gap: 10px;
}

.channel-body {
  font-family: 'Instrument Sans', sans-serif;
  font-size: 13px;
  color: rgba(17,17,17,0.48);
  line-height: 1.75;
  margin: 0;
}

.channel-divider {
  border-top: 1px solid rgba(17,17,17,0.08);
  margin: 8px 0;
}

.contact-form button[type="submit"]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
