import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-serif',
  display: 'swap',
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Satanas Smoke & Grill | Parrilla Premium en Cd Guzmán',
  description: 'El arte del fuego lento, llevado a su máxima expresión. Cortes premium, mariscos intensos y un ambiente perfecto para disfrutar sin prisas.',
  keywords: ['parrilla', 'smokehouse', 'carne', 'rib eye', 'aguachile', 'Cd Guzmán', 'Jalisco', 'restaurante'],
  openGraph: {
    title: 'Satanas Smoke & Grill',
    description: 'Cortes premium, mariscos intensos y un ambiente perfecto para disfrutar sin prisas.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#1a1210',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
