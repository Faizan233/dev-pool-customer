import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getLocale, getMessages } from 'next-intl/server'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'PoolMatch - Find Verified Pool Service Providers',
  description: 'AI-powered pool maintenance and construction marketplace. Connect with verified professionals for cleaning, repair, and new pool builds.',
  openGraph: {
    title: 'PoolMatch - Find Verified Pool Service Providers',
    description: 'AI-powered pool maintenance and construction marketplace',
    type: 'website',
  },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const locale = await getLocale()
  const messages = await getMessages()

  return (
    <html lang={locale} dir="ltr">
      <body className={inter.className}>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
