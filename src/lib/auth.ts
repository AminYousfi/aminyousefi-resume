import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'

const SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'aminyousefi-secret-key-change-in-prod')
const COOKIE_NAME = 'resume_token'

export async function signToken(userId: number): Promise<string> {
  return new SignJWT({ uid: userId })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('7d')
    .sign(SECRET)
}

export async function verifyToken(token: string): Promise<{ uid: number } | null> {
  try {
    const { payload } = await jwtVerify(token, SECRET)
    return { uid: payload.uid as number }
  } catch {
    return null
  }
}

export async function getSession(): Promise<{ uid: number } | null> {
  const cookieStore = cookies()
  const token = cookieStore.get(COOKIE_NAME)?.value
  if (!token) return null
  return verifyToken(token)
}

export { COOKIE_NAME }
