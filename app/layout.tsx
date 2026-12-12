import { Analytics } from '@vercel/analytics/next'
import { Cairo, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const cairo = Cairo({ subsets: ['arabic', 'latin'], variable: '--font-cairo', weight: ['400', '600', '700'] })
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', weight: ['600', '700'] })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', weight: ['700'] })

export const metadata: Metadata = {
  title: 'اختبار أساسيات الذكاء الاصطناعي | Krenin LXP',
  description: 'اختبار تفاعلي للمحاضرة الأولى حول أساسيات الذكاء الاصطناعي وهندسة التلقين، مع مؤقت ومراجعة تعليمية مفصلة.',
  generator: 'Krenin LXP',
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#FAF2FF',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${jakarta.variable} ${jetbrains.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
