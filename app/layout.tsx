import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ClientWrapper from '../components/ClientWrapper'
import PageTransition from '../components/PageTransition'

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-heading', weight: ['400', '500', '600', '700'] })
const inter = Inter({ subsets: ['latin'], variable: '--font-body', weight: ['300', '400', '500', '600', '700'] })
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', weight: ['400', '500'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://shanaya-paul.vercel.app'),
  title: 'Shanaya Mahendran · Full-Stack Developer',
  icons: {
    icon: '/favicon.svg?v=3',
    apple: '/apple-icon.svg?v=3',
  },
  description: 'Portfolio of Shanaya Mahendran, Full-Stack Developer & Tech Enthusiast building accessible and modern web applications.',
  keywords: ['Shanaya Mahendran', 'Full-Stack Developer', 'Frontend', 'Backend', 'Next.js', 'React', 'TypeScript', 'Portfolio'],
  authors: [{ name: 'Shanaya Mahendran' }],
  creator: 'Shanaya Mahendran',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://shanaya-paul.vercel.app',
    title: 'Shanaya Mahendran · Full-Stack Developer',
    description: 'Portfolio of Shanaya Mahendran, Full-Stack Developer & Tech Enthusiast building accessible and modern web applications.',
    siteName: 'Shanaya Mahendran Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Shanaya Mahendran · Full-Stack Developer',
    description: 'Portfolio of Shanaya Mahendran, Full-Stack Developer & Tech Enthusiast building accessible and modern web applications.',
    creator: '@shanayamahendran',
  },
  verification: {
    google: 'bh0b7LJf1HFbXOQRCLeR-hQIQ7TPrgjng47ZeuUuNZE',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Shanaya Mahendran',
  url: 'https://shanaya-paul.vercel.app',
  jobTitle: 'Full-Stack Developer',
  description: 'Full-Stack Developer & Tech Enthusiast building modern web applications using Next.js, React, TypeScript, Python, Prisma, and Supabase.',
  sameAs: [
    'https://github.com/shanaya-mahendran',
    'https://shanaya-paul.vercel.app'
  ],
  knowsAbout: [
    'Full-Stack Web Development',
    'Next.js',
    'React',
    'TypeScript',
    'JavaScript',
    'Python',
    'FastAPI',
    'Java',
    'Prisma ORM',
    'Supabase',
    'PostgreSQL',
    'MySQL',
    'SQLite',
    'Docker',
    'Tailwind CSS',
    'REST APIs',
    'Progressive Web Apps (PWA)',
    'Software Engineering'
  ],
  alumniOf: [
    {
      '@type': 'EducationalOrganization',
      name: 'University of Moratuwa'
    },
    {
      '@type': 'EducationalOrganization',
      name: 'University of the People'
    }
  ],
  memberOf: [
    {
      '@type': 'Organization',
      name: 'IEEE Computer Society'
    },
    {
      '@type': 'Organization',
      name: 'OMLAS (One Million Leaders Asia)'
    }
  ]
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F6EFE4' },
    { media: '(prefers-color-scheme: dark)', color: '#1C0A0F' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();",
          }}
        />
      </head>
      <body className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ClientWrapper>
          <Navbar />
          <main>
            <PageTransition>
              {children}
            </PageTransition>
          </main>
          <Footer />
        </ClientWrapper>
      </body>
    </html>
  )
}
