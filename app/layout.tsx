import type { Metadata, Viewport } from 'next'
import './globals.css'

const description = 'Coming soon to iPhone and Android. Find group rides near you or bring your gang, ride on one map, keep every memory. Join us on WhatsApp.'

export const metadata: Metadata = {
  metadataBase: new URL('https://roadbird.app'),
  title: { default: 'Roadbird · Group rides, remembered together', template: '%s · Roadbird' },
  description,
  applicationName: 'Roadbird',
  icons: { icon: '/favicon.png', apple: '/apple-touch-icon.png' },
  openGraph: { type: 'website', siteName: 'Roadbird', locale: 'en_IN', title: 'Roadbird · Ride together. Remember it together.', description, images: { url: '/og-roadbird-4.jpg', width: 1200, height: 630, alt: 'Roadbird: two riders on their motorcycles on a wet beach near Kannur' } },
  twitter: { card: 'summary_large_image', title: 'Roadbird · Ride together. Remember it together.', description, images: { url: '/og-roadbird-4.jpg', width: 1200, height: 630, alt: 'Roadbird: two riders on their motorcycles on a wet beach near Kannur' } },
}
export const viewport: Viewport = { themeColor: '#1B1A17' }

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><head><link rel="preload" href="/fonts/archivo.woff2" as="font" type="font/woff2" crossOrigin="" /></head><body>{children}</body></html>
}
