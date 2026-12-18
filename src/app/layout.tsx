import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'امین یوسفی | رزومه',
  description: 'رزومه و پورتفولیو امین یوسفی',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="font-vazir antialiased">
        <div className="geometric-bg" />
        {children}
      </body>
    </html>
  )
}
