import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import pool from '@/lib/db'

export async function GET() {
  const { rows } = await pool.query('SELECT * FROM education ORDER BY sort_order, id')
  return NextResponse.json(rows)
}

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const d = await req.json()
  const { rows } = await pool.query(
    `INSERT INTO education (user_id, institution, degree, field, start_date, end_date, description, sort_order)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
    [session.uid, d.institution, d.degree, d.field, d.start_date, d.end_date, d.description, d.sort_order || 0]
  )
  return NextResponse.json(rows[0], { status: 201 })
}

export async function PUT(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const d = await req.json()
  await pool.query(
    `UPDATE education SET institution=$2, degree=$3, field=$4, start_date=$5, end_date=$6, description=$7, sort_order=$8 WHERE id=$1 AND user_id=$9`,
    [d.id, d.institution, d.degree, d.field, d.start_date, d.end_date, d.description, d.sort_order, session.uid]
  )
  return NextResponse.json({ ok: true })
}

export async function DELETE(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const { searchParams } = new URL(req.url)
  await pool.query('DELETE FROM education WHERE id=$1 AND user_id=$2', [searchParams.get('id'), session.uid])
  return NextResponse.json({ ok: true })
}
