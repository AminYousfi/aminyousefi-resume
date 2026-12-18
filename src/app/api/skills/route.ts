import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import pool from '@/lib/db'

export async function GET() {
  const { rows } = await pool.query('SELECT * FROM skills ORDER BY category, sort_order, id')
  return NextResponse.json(rows)
}

export async function POST(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const d = await req.json()
  const { rows } = await pool.query(
    `INSERT INTO skills (user_id, name, level, category, sort_order) VALUES ($1,$2,$3,$4,$5) RETURNING *`,
    [session.uid, d.name, d.level || 80, d.category || 'عمومی', d.sort_order || 0]
  )
  return NextResponse.json(rows[0], { status: 201 })
}

export async function PUT(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const d = await req.json()
  await pool.query(
    `UPDATE skills SET name=$2, level=$3, category=$4, sort_order=$5 WHERE id=$1 AND user_id=$6`,
    [d.id, d.name, d.level, d.category, d.sort_order, session.uid]
  )
  return NextResponse.json({ ok: true })
}

export async function DELETE(req: NextRequest) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const { searchParams } = new URL(req.url)
  await pool.query('DELETE FROM skills WHERE id=$1 AND user_id=$2', [searchParams.get('id'), session.uid])
  return NextResponse.json({ ok: true })
}
