import nodemailer from 'nodemailer'

const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS = 8
const buckets = new Map()

const CONCERNS = ['Slow speed', 'Low sales', 'Customers abandoning checkout']
const SALES_EMAIL = 'sales@crescenticdigital.com'

function clientIp(req) {
  const forwarded = req.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return req.headers.get('x-real-ip') || 'local'
}

function isRateLimited(ip) {
  const now = Date.now()
  const recent = (buckets.get(ip) || []).filter((time) => now - time < WINDOW_MS)
  if (recent.length >= MAX_REQUESTS) {
    buckets.set(ip, recent)
    return true
  }
  recent.push(now)
  buckets.set(ip, recent)
  if (buckets.size > 5000) buckets.clear()
  return false
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function websiteUrl(value) {
  const trimmed = String(value || '').trim()
  if (!trimmed || trimmed.length > 300) return null
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
  try {
    const url = new URL(withProtocol)
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null
    if (!url.hostname.includes('.')) return null
    return url.href
  } catch {
    return null
  }
}

export async function POST(req) {
  if (isRateLimited(clientIp(req))) {
    return Response.json(
      { message: 'Too many audit requests. Please email sales@crescenticdigital.com.' },
      { status: 429 }
    )
  }

  if (!process.env.SMTP_HOST || !process.env.SMTP_USERNAME || !process.env.SMTP_PASSWORD) {
    return Response.json(
      { message: 'Audit requests are not configured yet. Please email sales@crescenticdigital.com.' },
      { status: 503 }
    )
  }

  let body
  try {
    body = await req.json()
  } catch {
    return Response.json({ message: 'Invalid request.' }, { status: 400 })
  }

  const url = websiteUrl(body?.url)
  const concern = CONCERNS.find((item) => item.toLowerCase() === String(body?.concern || '').trim().toLowerCase())
  const name = String(body?.name || '').trim().slice(0, 120)
  const email = String(body?.email || '').trim().slice(0, 200)

  if (!url) return Response.json({ message: 'Please enter a valid website URL.' }, { status: 400 })
  if (!concern) return Response.json({ message: 'Please choose a concern.' }, { status: 400 })
  if (name.length < 2) return Response.json({ message: 'Please enter your name.' }, { status: 400 })
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ message: 'Please enter a valid email address.' }, { status: 400 })
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USERNAME,
      pass: process.env.SMTP_PASSWORD,
    },
  })

  try {
    await transporter.sendMail({
      from: process.env.SMTP_SENDER_EMAIL || process.env.SMTP_USERNAME,
      to: SALES_EMAIL,
      replyTo: email,
      subject: `Free website audit request: ${url}`,
      html: `
        <p><strong>Website:</strong> ${escapeHtml(url)}</p>
        <p><strong>Biggest concern:</strong> ${escapeHtml(concern)}</p>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      `,
    })
    return Response.json({ success: true })
  } catch (error) {
    console.error('Audit email error:', error)
    return Response.json(
      { message: 'We could not send your request. Please email sales@crescenticdigital.com.' },
      { status: 502 }
    )
  }
}
