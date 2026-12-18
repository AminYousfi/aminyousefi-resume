import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import pool from '@/lib/db'
import { signToken, COOKIE_NAME } from '@/lib/auth'

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json()
    if (!email || !password) {
      return NextResponse.json({ error: 'ایمیل و رمز عبور الزامی است' }, { status: 400 })
    }

    const { rows } = await pool.query('SELECT id, password_hash FROM users WHERE email = $1', [email])
    if (rows.length === 0) {
      return NextResponse.json({ error: 'کاربر یافت نشد' }, { status: 401 })
    }

    const valid = await bcrypt.compare(password, rows[0].password_hash)
    if (!valid) {
      return NextResponse.json({ error: 'رمز عبور نادرست است' }, { status: 401 })
    }

    const token = await signToken(rows[0].id)
    const response = NextResponse.json({ ok: true })
    response.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60,
      path: '/',
    })
    return response
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
