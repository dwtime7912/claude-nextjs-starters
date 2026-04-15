import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers'
import { Header } from '@/components/layout/header'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: {
    default: 'StarterKit',
    template: '%s | StarterKit',
  },
  description: 'Next.js + TypeScript + Tailwind CSS + shadcn/ui 모던 웹 스타터킷',
  keywords: ['Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'],
  authors: [{ name: 'StarterKit' }],
  creator: 'StarterKit',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <Providers>
          {/* 모든 페이지에 공통 헤더 */}
          <Header />
          {children}
        </Providers>
      </body>
    </html>
  )
}
