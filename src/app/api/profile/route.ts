import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import pool from '@/lib/db'

export async function GET() {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const { rows } = await pool.query('SELECT * FROM profile WHERE user_id = $1', [session.uid])
  return NextResponse.json(rows[0] || null)
}

export async function PUT(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const data = await req.json()
  const fields = ['full_name','title','bio','phone','email','address','birth_date','photo_url','social_links','custom_sections']
  const sets = fields.map((f, i) => `${f} = $${i + 2}`).join(', ')
  const values = fields.map(f => data[f] ?? null)
  
  await pool.query(
    `INSERT INTO profile (user_id, ${fields.join(', ')})
     VALUES ($1, ${fields.map((_, i) => `$${i + 2}`).join(', ')})
     ON CONFLICT (user_id) DO UPDATE SET ${sets}, updated_at = NOW()`,
    [session.uid, ...values]
  )
  return NextResponse.json({ ok: true })
}
