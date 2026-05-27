import type { Metadata } from 'next'
import { Playfair_Display, DM_Sans } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: "Jay's Real Estate | Find Your Dream Home",
    template: "%s | Jay's Real Estate",
  },
  description:
    "Discover luxury properties and exclusive listings with Jay's Real Estate. 500+ listings, 12 years of experience, 98% client satisfaction.",
  keywords: ['real estate', 'luxury homes', 'property listings', 'buy home', 'sell home'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: "Jay's Real Estate",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
