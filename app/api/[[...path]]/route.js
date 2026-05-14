import { NextResponse } from 'next/server'
import { MongoClient } from 'mongodb'
import { v4 as uuidv4 } from 'uuid'

let client
let db

async function getDb() {
  if (db) return db
  client = new MongoClient(process.env.MONGO_URL)
  await client.connect()
  db = client.db(process.env.DB_NAME || 'shukla_enterprises')
  return db
}

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Admin-Token',
}

const ADMIN_TOKEN = process.env.ADMIN_PASSWORD || 'shukla@admin2025'

function isAdmin(request) {
  const auth = request.headers.get('x-admin-token') || ''
  return auth && auth === ADMIN_TOKEN
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS })
}

// === Notification stubs (will be activated once user adds API keys) ===
async function notifyEmail(doc) {
  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.NOTIFY_EMAIL || 'info@shuklaenterprises.in'
  const from = process.env.RESEND_FROM || 'Shukla Enterprises <onboarding@resend.dev>'
  if (!apiKey) return { ok: false, skipped: true, reason: 'RESEND_API_KEY not set' }
  try {
    const html = `
      <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;background:#0a0d1e;color:#fff;padding:28px;border-radius:12px">
        <h2 style="background:linear-gradient(135deg,#fde68a,#f59e0b);-webkit-background-clip:text;background-clip:text;color:transparent;margin:0 0 8px">🔔 New Inquiry — Shukla Enterprises</h2>
        <p style="color:#9ca3af;margin:0 0 20px">A new customer just submitted an inquiry.</p>
        <table style="width:100%;border-collapse:collapse;background:#111827;border-radius:8px;overflow:hidden">
          <tr><td style="padding:12px 16px;border-bottom:1px solid #1f2937;color:#9ca3af;width:120px">Name</td><td style="padding:12px 16px;border-bottom:1px solid #1f2937;color:#fff;font-weight:600">${doc.name}</td></tr>
          <tr><td style="padding:12px 16px;border-bottom:1px solid #1f2937;color:#9ca3af">Phone</td><td style="padding:12px 16px;border-bottom:1px solid #1f2937;color:#fff;font-weight:600"><a href="tel:${doc.phone}" style="color:#fbbf24;text-decoration:none">${doc.phone}</a></td></tr>
          <tr><td style="padding:12px 16px;border-bottom:1px solid #1f2937;color:#9ca3af">Email</td><td style="padding:12px 16px;border-bottom:1px solid #1f2937;color:#fff">${doc.email || '—'}</td></tr>
          <tr><td style="padding:12px 16px;border-bottom:1px solid #1f2937;color:#9ca3af">Service</td><td style="padding:12px 16px;border-bottom:1px solid #1f2937;color:#fff;font-weight:600">${doc.service}</td></tr>
          <tr><td style="padding:12px 16px;color:#9ca3af;vertical-align:top">Message</td><td style="padding:12px 16px;color:#fff;white-space:pre-wrap">${doc.message || '—'}</td></tr>
        </table>
        <p style="color:#6b7280;font-size:12px;margin-top:20px">Received: ${new Date(doc.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</p>
      </div>`
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from, to: [to],
        subject: `🔔 New Inquiry — ${doc.name} (${doc.service})`,
        html,
        reply_to: doc.email || undefined,
      }),
    })
    const data = await r.json()
    return r.ok ? { ok: true, id: data.id } : { ok: false, error: data?.message || 'resend failed' }
  } catch (e) {
    return { ok: false, error: String(e.message || e) }
  }
}

async function notifyWhatsApp(doc) {
  const apiKey = process.env.WASENDER_API_KEY
  const to = process.env.WASENDER_BUSINESS_PHONE || '918920825390'
  if (!apiKey) return { ok: false, skipped: true, reason: 'WASENDER_API_KEY not set' }
  try {
    const text = `🔔 *New Inquiry — Shukla Enterprises*

👤 *Name:* ${doc.name}
📞 *Phone:* ${doc.phone}
✉️ *Email:* ${doc.email || '—'}
🎯 *Service:* ${doc.service}

📝 *Message:*
${doc.message || '—'}

🕒 ${new Date(doc.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST`
    const r = await fetch('https://wasenderapi.com/api/send-message', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ to, text }),
    })
    const data = await r.json().catch(() => ({}))
    return r.ok ? { ok: true, id: data?.id || data?.message_id } : { ok: false, error: data?.message || 'wasender failed' }
  } catch (e) {
    return { ok: false, error: String(e.message || e) }
  }
}

async function route(request, { params }) {
  const path = (params?.path || []).join('/')
  const method = request.method

  try {
    if (path === '' || path === 'health') {
      return NextResponse.json({ status: 'ok', service: 'Shukla Enterprises API' }, { headers: CORS })
    }

    // === Public: submit inquiry ===
    if (path === 'inquiry' && method === 'POST') {
      const body = await request.json()
      const { name, phone, email, service, message } = body || {}
      if (!name || !phone) {
        return NextResponse.json({ error: 'Name and phone are required' }, { status: 400, headers: CORS })
      }
      const database = await getDb()
      const doc = {
        id: uuidv4(),
        name: String(name).trim(),
        phone: String(phone).trim(),
        email: email ? String(email).trim() : '',
        service: service ? String(service).trim() : 'General Inquiry',
        message: message ? String(message).trim() : '',
        status: 'new',
        emailSent: false,
        whatsappSent: false,
        notes: '',
        createdAt: new Date().toISOString(),
      }
      await database.collection('inquiries').insertOne(doc)

      // Fire notifications in parallel (non-blocking response)
      Promise.allSettled([notifyEmail(doc), notifyWhatsApp(doc)]).then(async (results) => {
        const [emailRes, waRes] = results
        const update = {}
        if (emailRes.status === 'fulfilled' && emailRes.value.ok) update.emailSent = true
        if (waRes.status === 'fulfilled' && waRes.value.ok) update.whatsappSent = true
        if (emailRes.status === 'fulfilled') update.emailLog = emailRes.value
        if (waRes.status === 'fulfilled') update.whatsappLog = waRes.value
        if (Object.keys(update).length) {
          try { await database.collection('inquiries').updateOne({ id: doc.id }, { $set: update }) } catch {}
        }
      })

      return NextResponse.json({ success: true, id: doc.id, message: 'Inquiry submitted successfully' }, { headers: CORS })
    }

    // === Admin: login (verify password) ===
    if (path === 'admin/login' && method === 'POST') {
      const { password } = (await request.json()) || {}
      if (!password || password !== ADMIN_TOKEN) {
        return NextResponse.json({ error: 'Invalid password' }, { status: 401, headers: CORS })
      }
      return NextResponse.json({ success: true, token: ADMIN_TOKEN }, { headers: CORS })
    }

    // === Admin: list inquiries ===
    if (path === 'admin/inquiries' && method === 'GET') {
      if (!isAdmin(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: CORS })
      const database = await getDb()
      const list = await database
        .collection('inquiries')
        .find({}, { projection: { _id: 0 } })
        .sort({ createdAt: -1 })
        .limit(500)
        .toArray()
      const stats = {
        total: list.length,
        new: list.filter(i => i.status === 'new').length,
        contacted: list.filter(i => i.status === 'contacted').length,
        inProgress: list.filter(i => i.status === 'in-progress').length,
        closed: list.filter(i => i.status === 'closed').length,
      }
      return NextResponse.json({ inquiries: list, stats }, { headers: CORS })
    }

    // === Admin: update inquiry (status / notes) ===
    if (path.startsWith('admin/inquiries/') && method === 'PUT') {
      if (!isAdmin(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: CORS })
      const id = path.split('/')[2]
      const body = (await request.json()) || {}
      const update = {}
      if (body.status) update.status = body.status
      if (typeof body.notes === 'string') update.notes = body.notes
      update.updatedAt = new Date().toISOString()
      const database = await getDb()
      const r = await database.collection('inquiries').updateOne({ id }, { $set: update })
      return NextResponse.json({ success: r.matchedCount > 0 }, { headers: CORS })
    }

    // === Admin: delete inquiry ===
    if (path.startsWith('admin/inquiries/') && method === 'DELETE') {
      if (!isAdmin(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: CORS })
      const id = path.split('/')[2]
      const database = await getDb()
      const r = await database.collection('inquiries').deleteOne({ id })
      return NextResponse.json({ success: r.deletedCount > 0 }, { headers: CORS })
    }

    // === Admin: test notifications ===
    if (path === 'admin/test-notify' && method === 'POST') {
      if (!isAdmin(request)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: CORS })
      const sample = {
        name: 'Test Customer',
        phone: '+91 99999 99999',
        email: 'test@example.com',
        service: 'Test — Admin Notification',
        message: 'This is a test notification from the admin panel.',
        createdAt: new Date().toISOString(),
      }
      const [e, w] = await Promise.all([notifyEmail(sample), notifyWhatsApp(sample)])
      return NextResponse.json({ email: e, whatsapp: w }, { headers: CORS })
    }

    return NextResponse.json({ error: 'Not found' }, { status: 404, headers: CORS })
  } catch (e) {
    return NextResponse.json({ error: e.message || 'Server error' }, { status: 500, headers: CORS })
  }
}

export const GET = route
export const POST = route
export const PUT = route
export const DELETE = route
