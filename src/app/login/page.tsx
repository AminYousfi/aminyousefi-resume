'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [isRegister, setIsRegister] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const url = isRegister ? '/api/auth/register' : '/api/auth/login'
      const body = isRegister ? { email, password, name } : { email, password }
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'خطا در ورود')
        return
      }
      router.push('/admin')
      router.refresh()
    } catch {
      setError('خطای شبکه')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="section-card w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-2 gradient-text">
          {isRegister ? 'ثبت‌نام' : 'ورود به پنل مدیریت'}
        </h1>
        <p className="text-center text-slate-500 text-sm mb-8">
          {isRegister ? 'حساب مدیریتی جدید بسازید' : 'با حساب خود وارد شوید'}
        </p>

        {error && (
          <div className="bg-red-50 text-red-700 text-sm p-3 rounded-xl mb-4 text-center">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="block text-sm font-medium mb-1">نام</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition"
                placeholder="نام و نام خانوادگی"
              />
            </div>
          )}
          <div>
            <label className="block text-sm font-medium mb-1">ایمیل</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition"
              placeholder="email@example.com"
              dir="ltr"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">رمز عبور</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition"
              placeholder="••••••••"
              dir="ltr"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-l from-primary-600 to-indigo-600 text-white font-bold hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? 'در حال پردازش...' : (isRegister ? 'ثبت‌نام' : 'ورود')}
          </button>
        </form>

        <p className="text-center text-sm mt-6 text-slate-500">
          {isRegister ? 'قبلاً ثبت‌نام کرده‌اید؟' : 'حساب ندارید؟'}{' '}
          <button onClick={() => setIsRegister(!isRegister)} className="text-primary-600 hover:underline font-medium">
            {isRegister ? 'ورود' : 'ثبت‌نام'}
          </button>
        </p>
      </div>
    </main>
  )
}
