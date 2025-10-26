import type { Metadata } from 'next'
import { Inter, Playfair_Display, Cormorant_Garamond } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/lib/context/CartContext'
import { AuthProvider } from '@/lib/context/AuthContext'
import { Toaster } from '@/components/ui/Toaster'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap'
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap'
})

export const metadata: Metadata = {
  title: {
    default: 'LUXE PARFUM - Premium Fragrances & Accessories',
    template: '%s | LUXE PARFUM'
  },
  description: 'Discover the finest collection of luxury perfumes and accessories. Premium fragrances crafted for the discerning individual.',
  keywords: ['luxury perfume', 'premium fragrance', 'designer perfume', 'luxury accessories'],
  authors: [{ name: 'LUXE PARFUM' }],
  creator: 'LUXE PARFUM',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://luxeparfum.com',
    siteName: 'LUXE PARFUM',
    title: 'LUXE PARFUM - Premium Fragrances & Accessories',
    description: 'Discover the finest collection of luxury perfumes and accessories.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LUXE PARFUM - Premium Fragrances & Accessories',
    description: 'Discover the finest collection of luxury perfumes and accessories.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${cormorant.variable}`}>
      <body className="bg-black text-white antialiased">
        <AuthProvider>
          <CartProvider>
            <div className="min-h-screen flex flex-col">
              <Navigation />
              <main className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
            <Toaster />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
