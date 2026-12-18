import type { Metadata, Viewport } from 'next'
import './globals.css'

const description = 'Say “Mark spot” as you ride and Roadbird keeps the place, with your photos, songs and who came. Ride it again with your gang. Join the riders on WhatsApp.'

export const metadata: Metadata = {
  metadataBase: new URL('https://roadbird.app'),
  title: { default: 'Roadbird: the riders’ app that remembers every place', template: '%s · Roadbird' },
  description,
  applicationName: 'Roadbird',
  icons: { icon: '/favicon.png', apple: '/apple-touch-icon.png' },
  openGraph: { type: 'website', siteName: 'Roadbird', locale: 'en_IN', title: 'Say “Mark spot”. Keep riding.', description, images: { url: '/og.jpg', width: 1200, height: 630, alt: 'A rider stopped at a viewpoint above Munnar' } },
  twitter: { card: 'summary_large_image', title: 'Say “Mark spot”. Keep riding.', description, images: { url: '/og.jpg', width: 1200, height: 630, alt: 'A rider stopped at a viewpoint above Munnar' } },
}
export const viewport: Viewport = { themeColor: '#1B1A17' }

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><head><link rel="preload" href="/fonts/archivo.woff2" as="font" type="font/woff2" crossOrigin="" /></head><body>{children}</body></html>
}
