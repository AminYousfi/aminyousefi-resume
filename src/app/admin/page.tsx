'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

type Tab = 'profile' | 'experiences' | 'education' | 'skills' | 'projects'

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>('profile')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')
  const router = useRouter()

  const [profile, setProfile] = useState<any>({})
  const [experiences, setExperiences] = useState<any[]>([])
  const [education, setEducation] = useState<any[]>([])
  const [skills, setSkills] = useState<any[]>([])
  const [projects, setProjects] = useState<any[]>([])

  useEffect(() => {
    Promise.all([
      fetch('/api/profile').then(r => r.json()),
      fetch('/api/experiences').then(r => r.json()),
      fetch('/api/education').then(r => r.json()),
      fetch('/api/skills').then(r => r.json()),
      fetch('/api/projects').then(r => r.json()),
    ]).then(([p, exp, edu, sk, pr]) => {
      setProfile(p || {})
      setExperiences(exp || [])
      setEducation(edu || [])
      setSkills(sk || [])
      setProjects(pr || [])
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/login')
  }

  async function saveProfile() {
    setSaving(true)
    const res = await fetch('/api/profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profile),
    })
    setSaving(false)
    setMsg(res.ok ? 'ذخیره شد ✓' : 'خطا در ذخیره')
    setTimeout(() => setMsg(''), 3000)
  }

  async function addItem(endpoint: string, item: any, setter: Function) {
    const res = await fetch(`/api/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item),
    })
    if (res.ok) {
      const created = await res.json()
      setter((prev: any[]) => [...prev, created])
    }
  }

  async function updateItem(endpoint: string, item: any, setter: Function) {
    const res = await fetch(`/api/${endpoint}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item),
    })
    if (res.ok) {
      setter((prev: any[]) => prev.map(p => p.id === item.id ? item : p))
    }
  }

  async function deleteItem(endpoint: string, id: number, setter: Function) {
    if (!confirm('آیا مطمئنید؟')) return
    await fetch(`/api/${endpoint}?id=${id}`, { method: 'DELETE' })
    setter((prev: any[]) => prev.filter(p => p.id !== id))
  }

  const tabs = [
    { key: 'profile', label: 'پروفایل' },
    { key: 'experiences', label: 'تجربیات' },
    { key: 'education', label: 'تحصیلات' },
    { key: 'skills', label: 'مهارت‌ها' },
    { key: 'projects', label: 'پروژه‌ها' },
  ]

  if (loading) return <div className="min-h-screen flex items-center justify-center text-slate-400">در حال بارگذاری...</div>

  return (
    <main className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="font-bold text-lg gradient-text">پنل مدیریت</h1>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm text-slate-500 hover:text-primary-600">مشاهده سایت</Link>
            <button onClick={logout} className="text-sm text-red-500 hover:text-red-700">خروج</button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="max-w-6xl mx-auto px-6 mt-6">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key as Tab)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition ${
                tab === t.key ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {msg && <div className="mt-4 bg-green-50 text-green-700 px-4 py-2 rounded-xl text-sm">{msg}</div>}

        {/* Profile Tab */}
        {tab === 'profile' && (
          <div className="mt-6 section-card space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="نام کامل" value={profile.full_name} onChange={v => setProfile({...profile, full_name: v})} />
              <Field label="عنوان شغلی" value={profile.title} onChange={v => setProfile({...profile, title: v})} />
              <Field label="تاریخ تولد" value={profile.birth_date} onChange={v => setProfile({...profile, birth_date: v})} />
              <Field label="تلفن" value={profile.phone} onChange={v => setProfile({...profile, phone: v})} />
              <Field label="ایمیل" value={profile.email} onChange={v => setProfile({...profile, email: v})} />
              <Field label="آدرس" value={profile.address} onChange={v => setProfile({...profile, address: v})} />
              <Field label="آدرس عکس پروفایل" value={profile.photo_url} onChange={v => setProfile({...profile, photo_url: v})} />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">درباره من</label>
              <textarea value={profile.bio || ''} onChange={e => setProfile({...profile, bio: e.target.value})}
                rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">شبکه‌های اجتماعی (JSON)</label>
              <textarea value={profile.social_links ? JSON.stringify(profile.social_links, null, 2) : ''}
                onChange={e => { try { setProfile({...profile, social_links: JSON.parse(e.target.value || 'null')}) } catch {} }}
                rows={4} dir="ltr" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 outline-none font-mono text-sm" />
            </div>
            <button onClick={saveProfile} disabled={saving} className="px-6 py-3 rounded-xl bg-primary-600 text-white font-bold hover:bg-primary-700 transition disabled:opacity-50">
              {saving ? 'در حال ذخیره...' : 'ذخیره تغییرات'}
            </button>
          </div>
        )}

        {/* Experiences Tab */}
        {tab === 'experiences' && (
          <ListTab
            items={experiences}
            endpoint="experiences"
            fields={['company','position','start_date','end_date','description']}
            labels={{ company:'شرکت', position:'سمت', start_date:'از', end_date:'تا', description:'توضیحات' }}
            setItems={setExperiences}
            addItem={addItem}
            updateItem={updateItem}
            deleteItem={deleteItem}
          />
        )}

        {/* Education Tab */}
        {tab === 'education' && (
          <ListTab
            items={education}
            endpoint="education"
            fields={['institution','degree','field','start_date','end_date','description']}
            labels={{ institution:'دانشگاه', degree:'مقطع', field:'رشته', start_date:'از', end_date:'تا', description:'توضیحات' }}
            setItems={setEducation}
            addItem={addItem}
            updateItem={updateItem}
            deleteItem={deleteItem}
          />
        )}

        {/* Skills Tab */}
        {tab === 'skills' && (
          <ListTab
            items={skills}
            endpoint="skills"
            fields={['name','level','category']}
            labels={{ name:'مهارت', level:'سطح (٪)', category:'دسته‌بندی' }}
            setItems={setSkills}
            addItem={addItem}
            updateItem={updateItem}
            deleteItem={deleteItem}
          />
        )}

        {/* Projects Tab */}
        {tab === 'projects' && (
          <ListTab
            items={projects}
            endpoint="projects"
            fields={['title','description','url','tech_stack','image_url']}
            labels={{ title:'عنوان', description:'توضیحات', url:'لینک', tech_stack:'تکنولوژی‌ها (comma)', image_url:'تصویر' }}
            setItems={setProjects}
            addItem={addItem}
            updateItem={updateItem}
            deleteItem={deleteItem}
          />
        )}
      </div>
    </main>
  )
}

function Field({ label, value, onChange }: { label: string; value?: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <input value={value || ''} onChange={e => onChange(e.target.value)}
        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 outline-none" />
    </div>
  )
}

function ListTab({ items, endpoint, fields, labels, setItems, addItem, updateItem, deleteItem }: any) {
  const [editing, setEditing] = useState<number | null>(null)
  const [draft, setDraft] = useState<any>({})

  function startEdit(item: any) {
    setEditing(item.id)
    setDraft({ ...item, tech_stack: Array.isArray(item.tech_stack) ? item.tech_stack.join(', ') : item.tech_stack || '' })
  }

  function startNew() {
    const empty: any = {}
    fields.forEach((f: string) => { empty[f] = '' })
    setEditing(-1)
    setDraft(empty)
  }

  async function save() {
    const data = { ...draft }
    if (data.tech_stack && typeof data.tech_stack === 'string') {
      data.tech_stack = data.tech_stack.split(',').map((s: string) => s.trim()).filter(Boolean)
    }
    if (editing === -1) {
      await addItem(endpoint, data, setItems)
    } else {
      await updateItem(endpoint, data, setItems)
    }
    setEditing(null)
  }

  return (
    <div className="mt-6 space-y-4">
      <button onClick={startNew} className="px-4 py-2 rounded-xl bg-primary-600 text-white text-sm font-medium hover:bg-primary-700">
        + افزودن جدید
      </button>

      {items.map((item: any) => (
        <div key={item.id} className="section-card">
          {editing === item.id ? (
            <div className="space-y-3">
              {fields.map((f: string) => (
                <div key={f}>
                  <label className="block text-xs font-medium text-slate-500 mb-1">{labels[f] || f}</label>
                  <input value={draft[f] ?? ''} onChange={e => setDraft({...draft, [f]: e.target.value})}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-primary-500 outline-none text-sm" />
                </div>
              ))}
              <div className="flex gap-2">
                <button onClick={save} className="px-4 py-2 rounded-lg bg-primary-600 text-white text-sm">ذخیره</button>
                <button onClick={() => setEditing(null)} className="px-4 py-2 rounded-lg bg-slate-100 text-sm">لغو</button>
              </div>
            </div>
          ) : (
            <div className="flex items-start justify-between">
              <div>
                <p className="font-medium">{item[fields[0]]} {item[fields[1]] ? `- ${item[fields[1]]}` : ''}</p>
                {item[fields[2]] && <p className="text-sm text-slate-500">{item[fields[2]]}</p>}
              </div>
              <div className="flex gap-2">
                <button onClick={() => startEdit(item)} className="text-xs text-primary-600 hover:underline">ویرایش</button>
                <button onClick={() => deleteItem(endpoint, item.id, setItems)} className="text-xs text-red-500 hover:underline">حذف</button>
              </div>
            </div>
          )}
        </div>
      ))}

      {editing === -1 && (
        <div className="section-card space-y-3 border-2 border-dashed border-primary-200">
          {fields.map((f: string) => (
            <div key={f}>
              <label className="block text-xs font-medium text-slate-500 mb-1">{labels[f] || f}</label>
              <input value={draft[f] ?? ''} onChange={e => setDraft({...draft, [f]: e.target.value})}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-primary-500 outline-none text-sm" />
            </div>
          ))}
          <div className="flex gap-2">
            <button onClick={save} className="px-4 py-2 rounded-lg bg-primary-600 text-white text-sm">افزودن</button>
            <button onClick={() => setEditing(null)} className="px-4 py-2 rounded-lg bg-slate-100 text-sm">لغو</button>
          </div>
        </div>
      )}
    </div>
  )
}
