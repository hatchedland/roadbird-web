import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://roadbird.app'),
  title: { default: 'Roadbird: ride, mark the places worth stopping for, find them again', template: '%s · Roadbird' },
  description: 'A ride app for motorcycles and scooters, built around the places you stop. Join the community while we build it for iPhone and Android.',
  icons: { icon: '/favicon.png', apple: '/apple-touch-icon.png' },
  openGraph: { siteName: 'Roadbird', images: '/icon-512.png' },
}
export const viewport: Viewport = { themeColor: '#1B1A17' }

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><head><link rel="preload" href="/fonts/archivo.woff2" as="font" type="font/woff2" crossOrigin="" /></head><body>{children}</body></html>
}
