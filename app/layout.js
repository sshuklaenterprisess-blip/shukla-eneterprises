import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/sonner'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' })

export const metadata = {
  metadataBase: new URL('https://shukla.enterprises'),
  title: "Shukla Enterprises | India's Trusted Digital Documentation & Travel Service Partner",
  description: 'Fast, Reliable & Professional Online Services for PAN Card, Aadhaar, Passport, Travel Booking, GST, ITR, Visa & International Assistance. Delhi-based digital service provider.',
  keywords: 'PAN Card Apply, Aadhaar Correction, Passport Apply, GST Registration, ITR Filing, Flight Booking, Visa Assistance, Shukla Enterprises, Delhi Digital Services, Canada Police Verification, Immigration Support, Digital Marketing, GEM Tender, GEM Assistance',
  authors: [{ name: 'Shukla Enterprises' }],
  applicationName: 'Shukla Enterprises',
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
    shortcut: '/favicon.ico',
  },
  openGraph: {
    title: 'Shukla Enterprises — Digital Documentation & Travel Services',
    description: "India's Trusted Digital Documentation & Travel Service Partner. Government docs, travel, financial & international assistance.",
    url: 'https://shukla.enterprises',
    siteName: 'Shukla Enterprises',
    type: 'website',
    locale: 'en_IN',
    images: [
      { url: '/icon-512.png', width: 512, height: 512, alt: 'Shukla Enterprises' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shukla Enterprises',
    description: "India's Trusted Digital Documentation & Travel Service Partner",
    images: ['/icon-512.png'],
  },
  robots: 'index, follow',
  formatDetection: { telephone: true, email: true, address: true },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#05060f',
  viewportFit: 'cover',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Shukla Enterprises" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="format-detection" content="telephone=yes" />
        {/* Structured data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Shukla Enterprises',
              founder: 'Sumit Shukla',
              telephone: ['+91-89208-25390', '+91-97162-83041'],
              email: 'info@shuklaenterprises.in',
              url: 'https://shukla.enterprises',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '3829/7 Shop No. 3, Old Plot 70, In Front of Metro Pillar 233, Kanhaiya Nagar, Tri Nagar',
                addressLocality: 'Delhi',
                postalCode: '110035',
                addressCountry: 'IN',
              },
              taxID: '07IMSPS7376R1ZC',
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased bg-[#05060f] text-white overflow-x-hidden">
        {children}
        <Toaster theme="dark" position="top-center" richColors />
      </body>
    </html>
  )
}
