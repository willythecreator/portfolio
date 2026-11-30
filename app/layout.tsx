import type { Metadata, Viewport } from 'next'
import { Share_Tech_Mono } from 'next/font/google'
import './globals.css'

const shareTechMono = Share_Tech_Mono({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-share-tech-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ArcByte OS',
  description: 'ArcByte OS — Willy’s retro CRT portfolio. Systems, emulation, and cosmos.',
  metadataBase: new URL('https://willythecreator.vercel.app'),
  openGraph: {
    title: 'ArcByte OS',
    description: 'Willy’s retro CRT portfolio — systems, emulation, and cosmos.',
    type: 'website',
    url: 'https://willythecreator.vercel.app',
    siteName: 'ArcByte OS',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'ArcByte OS' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ArcByte OS',
    description: 'Willy’s retro CRT portfolio — systems, emulation, and cosmos.',
    images: ['/opengraph-image'],
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }, { url: '/favicon.ico' }],
    shortcut: '/favicon.ico',
    apple: '/icon-192.png',
  },
  manifest: '/manifest.json',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#000a02',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={shareTechMono.variable}>
      <body className={shareTechMono.className}>{children}</body>
    </html>
  )
}