import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import { personal } from '@/data/personal'

export const metadata: Metadata = {
  metadataBase: new URL('https://shahzaib.dev'),
  title: {
    default: `${personal.fullName} — ${personal.role}`,
    template: `%s | ${personal.fullName}`,
  },
  description: personal.tagline,
  keywords: [
    'Frontend Engineer', 'Full-Stack Developer', 'React Developer', 'Next.js Developer',
    'Django Developer', 'TypeScript Developer', 'Python Developer',
    'Firebase Developer', 'Web Developer Pakistan', 'Muhammad Shahzad Developer',
  ],
  authors: [{ name: personal.fullName, url: 'https://github.com/software-engineer-muhammad-shahzad' }],
  creator: personal.fullName,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://github.com/software-engineer-muhammad-shahzad',
    title: `${personal.fullName} — ${personal.role}`,
    description: personal.tagline,
    siteName: `${personal.fullName} Portfolio`,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: `${personal.fullName} — ${personal.role}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${personal.fullName} — ${personal.role}`,
    description: personal.tagline,
    images: ['/og-image.png'],
    creator: '@shahzaib',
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body className="font-sans min-h-screen">
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
