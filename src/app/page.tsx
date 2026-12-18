import pool from '@/lib/db'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

async function getData() {
  try {
    const [profile] = await pool.query('SELECT * FROM profile LIMIT 1')
    const [experiences] = await pool.query('SELECT * FROM experiences ORDER BY sort_order, id')
    const [education] = await pool.query('SELECT * FROM education ORDER BY sort_order, id')
    const [skills] = await pool.query('SELECT * FROM skills ORDER BY category, sort_order, id')
    const [projects] = await pool.query('SELECT * FROM projects ORDER BY sort_order, id')
    return {
      profile: profile.rows[0] || null,
      experiences: experiences.rows,
      education: education.rows,
      skills: skills.rows,
      projects: projects.rows,
    }
  } catch {
    return { profile: null, experiences: [], education: [], skills: [], projects: [] }
  }
}

export default async function HomePage() {
  const { profile, experiences, education, skills, projects } = await getData()

  const p = profile || {
    full_name: 'امین یوسفی',
    title: 'مهندس برق | توسعه‌دهنده',
    bio: 'دانشجوی مهندسی برق، علاقه‌مند به فناوری و توسعه نرم‌افزار',
    phone: '09920805878',
    email: '',
    birth_date: '۱ فروردین ۱۳۸۴',
    social_links: null,
  }

  const groupedSkills: Record<string, typeof skills> = {}
  for (const s of skills) {
    const cat = s.category || 'عمومی'
    if (!groupedSkills[cat]) groupedSkills[cat] = []
    groupedSkills[cat].push(s)
  }

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="hero-pattern text-white">
        <div className="max-w-4xl mx-auto px-6 py-20 relative z-10">
          <div className="flex items-start justify-between animate-in">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-3">{p.full_name}</h1>
              <p className="text-xl md:text-2xl opacity-90 mb-6">{p.title}</p>
              <p className="text-base opacity-75 max-w-lg leading-relaxed">{p.bio}</p>
            </div>
            {p.photo_url && (
              <div className="hidden md:block w-32 h-32 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
                <img src={p.photo_url} alt={p.full_name} className="w-full h-full object-cover" />
              </div>
            )}
          </div>

          {/* Contact pills */}
          <div className="flex flex-wrap gap-3 mt-8 animate-in animate-delay-2">
            {p.phone && (
              <span className="bg-white/10 backdrop-blur px-4 py-2 rounded-full text-sm flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                {p.phone}
              </span>
            )}
            {p.birth_date && (
              <span className="bg-white/10 backdrop-blur px-4 py-2 rounded-full text-sm flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                {p.birth_date}
              </span>
            )}
            {p.email && (
              <span className="bg-white/10 backdrop-blur px-4 py-2 rounded-full text-sm flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                {p.email}
              </span>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6 py-12 space-y-8">
        {/* Experience */}
        {experiences.length > 0 && (
          <section className="animate-in animate-delay-1">
            <h2 className="text-2xl font-bold mb-6 gradient-text flex items-center gap-3">
              <svg className="w-6 h-6" style={{color:'var(--primary)'}} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              تجربیات کاری
            </h2>
            <div className="relative pr-12 space-y-6">
              <div className="timeline-line" />
              {experiences.map(exp => (
                <div key={exp.id} className="section-card relative">
                  <div className="timeline-dot" />
                  <h3 className="font-bold text-lg">{exp.position}</h3>
                  <p className="text-primary-600 font-medium">{exp.company}</p>
                  <p className="text-sm text-slate-500 mt-1">{exp.start_date} {exp.end_date ? `— ${exp.end_date}` : '— اکنون'}</p>
                  {exp.description && <p className="mt-3 text-slate-600 leading-relaxed">{exp.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section className="animate-in animate-delay-2">
            <h2 className="text-2xl font-bold mb-6 gradient-text flex items-center gap-3">
              <svg className="w-6 h-6" style={{color:'var(--primary)'}} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 14l9-5-9-5-9 5 9 5z" /><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>
              تحصیلات
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {education.map(edu => (
                <div key={edu.id} className="section-card">
                  <h3 className="font-bold">{edu.institution}</h3>
                  <p className="text-primary-600 font-medium">{edu.degree} {edu.field ? `در ${edu.field}` : ''}</p>
                  <p className="text-sm text-slate-500 mt-1">{edu.start_date} {edu.end_date ? `— ${edu.end_date}` : ''}</p>
                  {edu.description && <p className="mt-2 text-sm text-slate-600">{edu.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section className="animate-in animate-delay-3">
            <h2 className="text-2xl font-bold mb-6 gradient-text flex items-center gap-3">
              <svg className="w-6 h-6" style={{color:'var(--primary)'}} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.546.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
              مهارت‌ها
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {Object.entries(groupedSkills).map(([cat, items]) => (
                <div key={cat} className="section-card">
                  <h3 className="font-bold mb-4 text-slate-700">{cat}</h3>
                  <div className="space-y-3">
                    {items.map(s => (
                      <div key={s.id}>
                        <div className="flex justify-between text-sm mb-1">
                          <span>{s.name}</span>
                          <span className="text-slate-400">{s.level}%</span>
                        </div>
                        <div className="skill-bar">
                          <div className="skill-bar-fill" style={{ width: `${s.level}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section className="animate-in animate-delay-4">
            <h2 className="text-2xl font-bold mb-6 gradient-text flex items-center gap-3">
              <svg className="w-6 h-6" style={{color:'var(--primary)'}} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
              پروژه‌ها
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {projects.map(proj => (
                <div key={proj.id} className="section-card">
                  <h3 className="font-bold text-lg">{proj.title}</h3>
                  {proj.description && <p className="text-slate-600 mt-2 text-sm leading-relaxed">{proj.description}</p>}
                  {proj.tech_stack && proj.tech_stack.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {proj.tech_stack.map((t: string) => (
                        <span key={t} className="text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded-md">{t}</span>
                      ))}
                    </div>
                  )}
                  {proj.url && (
                    <a href={proj.url} target="_blank" rel="noopener" className="text-sm text-primary-600 hover:underline mt-3 inline-block">مشاهده پروژه ←</a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Footer */}
      <footer className="text-center py-8 text-sm text-slate-400">
        <p>© {new Date().getFullYear()} {p.full_name}</p>
        <Link href="/login" className="text-primary-500 hover:text-primary-700 mt-2 inline-block text-xs">ورود مدیر</Link>
      </footer>
    </main>
  )
}
