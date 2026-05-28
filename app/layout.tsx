import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

// Mocked font styles to bypass build-time Google Fonts downloads in restricted networks.
const spaceGrotesk = {
  style: {
    fontFamily: '"Space Grotesk", "Outfit", "Plus Jakarta Sans", "Inter", system-ui, sans-serif'
  }
}

const manrope = {
  style: {
    fontFamily: '"Manrope", "Plus Jakarta Sans", "Inter", system-ui, sans-serif'
  }
}

export const metadata: Metadata = {
  title: 'AtlasBuild Group - Global Construction & Engineering',
  description: 'Premium construction, engineering, and project delivery for ambitious spaces. 25+ years, 420+ projects, 18 countries.',
  icons: {
    icon: [
      {
        url: '/favicon.svg',
        type: 'image/svg+xml',
      },
      {
        url: '/favicon-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background" style={{
      '--font-display': spaceGrotesk.style.fontFamily,
      '--font-sans': manrope.style.fontFamily,
    } as React.CSSProperties}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
