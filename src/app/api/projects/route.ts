import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import pool from '@/lib/db'

export async function GET() {
  const { rows } = await pool.query('SELECT * FROM projects ORDER BY sort_order, id')
  return NextResponse.json(rows)
}

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const d = await req.json()
  const { rows } = await pool.query(
    `INSERT INTO projects (user_id, title, description, url, tech_stack, image_url, sort_order)
     VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
    [session.uid, d.title, d.description, d.url, d.tech_stack || [], d.image_url, d.sort_order || 0]
  )
  return NextResponse.json(rows[0], { status: 201 })
}

export async function PUT(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const d = await req.json()
  await pool.query(
    `UPDATE projects SET title=$2, description=$3, url=$4, tech_stack=$5, image_url=$6, sort_order=$7 WHERE id=$1 AND user_id=$8`,
    [d.id, d.title, d.description, d.url, d.tech_stack || [], d.image_url, d.sort_order, session.uid]
  )
  return NextResponse.json({ ok: true })
}

export async function DELETE(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const { searchParams } = new URL(req.url)
  await pool.query('DELETE FROM projects WHERE id=$1 AND user_id=$2', [searchParams.get('id'), session.uid])
  return NextResponse.json({ ok: true })
}
