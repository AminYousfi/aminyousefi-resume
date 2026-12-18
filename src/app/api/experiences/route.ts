import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import pool from '@/lib/db'

export async function GET() {
  const { rows } = await pool.query('SELECT * FROM experiences ORDER BY sort_order, id')
  return NextResponse.json(rows)
}

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const d = await req.json()
  const { rows } = await pool.query(
    `INSERT INTO experiences (user_id, company, position, start_date, end_date, description, sort_order)
     VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
    [session.uid, d.company, d.position, d.start_date, d.end_date, d.description, d.sort_order || 0]
  )
  return NextResponse.json(rows[0], { status: 201 })
}

export async function PUT(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const d = await req.json()
  await pool.query(
    `UPDATE experiences SET company=$2, position=$3, start_date=$4, end_date=$5, description=$6, sort_order=$7 WHERE id=$1 AND user_id=$8`,
    [d.id, d.company, d.position, d.start_date, d.end_date, d.description, d.sort_order, session.uid]
  )
  return NextResponse.json({ ok: true })
}

export async function DELETE(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  await pool.query('DELETE FROM experiences WHERE id=$1 AND user_id=$2', [id, session.uid])
  return NextResponse.json({ ok: true })
}
