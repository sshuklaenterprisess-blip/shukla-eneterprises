import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/sonner'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata = {
  title: 'Shukla Enterprises | India\'s Trusted Digital Documentation & Travel Service Partner',
  description: 'Fast, Reliable & Professional Online Services for PAN Card, Aadhaar, Passport, Travel Booking, GST, ITR, Visa & International Assistance. Delhi-based digital service provider.',
  keywords: 'PAN Card Apply, Aadhaar Correction, Passport Apply, GST Registration, ITR Filing, Flight Booking, Visa Assistance, Shukla Enterprises, Delhi Digital Services, Canada Police Verification, Immigration Support',
  authors: [{ name: 'Shukla Enterprises' }],
  openGraph: {
    title: 'Shukla Enterprises - Digital Documentation & Travel Services',
    description: 'India\'s Trusted Digital Documentation & Travel Service Partner. Government docs, travel, financial & international assistance.',
    type: 'website',
    locale: 'en_IN',
  },
  robots: 'index, follow',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-[#05060f] text-white overflow-x-hidden">
        {children}
        <Toaster theme="dark" position="top-center" richColors />
      </body>
    </html>
  )
}
