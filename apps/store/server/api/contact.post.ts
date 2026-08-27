export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()

  const body = await readBody(event) as {
    type?:      string
    title?:     string
    name?:      string
    firstName?: string
    lastName?:  string
    email?:     string
    phone?:     string
    language?:  string
    message?:   string
  }

  const firstName = (body.firstName ?? '').trim()
  const lastName  = (body.lastName  ?? '').trim()
  const name      = (body.name      ?? '').trim()
  const email     = (body.email     ?? '').trim()
  const message   = (body.message   ?? '').trim()
  const fullName  = name || `${firstName} ${lastName}`.trim()

  if (!fullName || !email) {
    throw createError({ statusCode: 400, message: 'Name and email are required' })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw createError({ statusCode: 400, message: 'Please provide a valid email address' })
  }
  if (!config.brevoApiKey) {
    throw createError({ statusCode: 503, message: 'Email sending is not configured. Set BREVO_API_KEY.' })
  }
  const rows = [
    ['Type of request', body.type ?? '—'],
    ['Title',           body.title ?? '—'],
    ['Name',            fullName],
    ['Email',           email],
    ['Phone',           body.phone ?? '—'],
    ['Language',        body.language ?? '—'],
  ]

  const htmlContent = `
    <div style="font-family:sans-serif;font-size:14px;color:#111;line-height:1.6;">
      <h2 style="font-weight:400;">New contact form submission</h2>
      <table cellpadding="4" cellspacing="0">
        ${rows.map(([k, v]) => `<tr><td style="color:#666;padding-right:12px;">${k}</td><td>${escapeHtml(String(v))}</td></tr>`).join('')}
      </table>
      <p style="margin-top:16px;color:#666;">Message</p>
      <p style="white-space:pre-wrap;">${escapeHtml(message) || '—'}</p>
    </div>
  `

  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'api-key':      config.brevoApiKey,
      accept:         'application/json',
    },
    body: JSON.stringify({
      sender:      { name: config.fromName, email: config.fromEmail },
      to:          [{ email: config.toEmail }],
      replyTo:     { email, name: fullName },
      subject:     `New enquiry from ${fullName}${body.type ? ` — ${body.type}` : ''}`,
      htmlContent,
    }),
  })

  if (!res.ok) {
    const detail = await res.text().catch(() => '')
    throw createError({ statusCode: 502, message: `Failed to send message (Brevo ${res.status}): ${detail}` })
  }

  return { success: true }
})

function escapeHtml(str: string) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}
