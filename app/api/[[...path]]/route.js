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
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS })
}

async function route(request, { params }) {
  const path = (params?.path || []).join('/')
  const method = request.method

  try {
    // Health
    if (path === '' || path === 'health') {
      return NextResponse.json({ status: 'ok', service: 'Shukla Enterprises API' }, { headers: CORS })
    }

    // Inquiry / Contact form submission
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
        createdAt: new Date().toISOString(),
      }
      await database.collection('inquiries').insertOne(doc)
      return NextResponse.json({ success: true, id: doc.id, message: 'Inquiry submitted successfully' }, { headers: CORS })
    }

    if (path === 'inquiry' && method === 'GET') {
      const database = await getDb()
      const list = await database
        .collection('inquiries')
        .find({}, { projection: { _id: 0 } })
        .sort({ createdAt: -1 })
        .limit(100)
        .toArray()
      return NextResponse.json({ inquiries: list }, { headers: CORS })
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
