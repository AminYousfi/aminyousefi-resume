import { NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import pool from '@/lib/db'

export async function GET() {
  const session = await getSession()
  if (!session) {
    return NextResponse.json({ user: null })
  }
  const { rows } = await pool.query('SELECT id, email FROM users WHERE id = $1', [session.uid])
  if (rows.length === 0) {
    return NextResponse.json({ user: null })
  }
  return NextResponse.json({ user: rows[0] })
}
