import type { Metadata } from 'next'
import { Libre_Baskerville, IBM_Plex_Sans, JetBrains_Mono } from 'next/font/google'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { getNavigationData, type NavigationData } from '@/lib/data'
import './globals.css'

const libreBaskerville = Libre_Baskerville({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const ibmPlexSans = IBM_Plex_Sans({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Quick Title Loans - Fast Cash Using Your Vehicle Title',
    template: '%s | Quick Title Loans',
  },
  description: 'Get cash fast with title loans. Licensed in California and Florida. Keep driving your car while you pay. Same-day approval available. Apply online or call now.',
  keywords: ['title loans', 'car title loans', 'auto title loans', 'fast cash', 'same day loans', 'California title loans', 'Florida title loans'],
  authors: [{ name: 'Quick Title Loans' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Quick Title Loans',
  },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Wrap in try-catch to prevent admin panel from breaking
  let navData: NavigationData = { services: [], states: [] }
  try {
    navData = await getNavigationData()
  } catch (error) {
    console.error('Error loading navigation data:', error)
  }

  return (
    <html lang="en" className={`${libreBaskerville.variable} ${ibmPlexSans.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased">
        <Header
          services={navData.services}
          states={navData.states}
        />
        <main className="pt-20">
          {children}
        </main>
        <Footer
          services={navData.services}
          states={navData.states}
        />
      </body>
    </html>
  )
}
