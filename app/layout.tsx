import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { Navigation } from '@/components/navigation'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'AI-Native Driven Development - Premium Book',
    template: '%s | AI-Native Book'
  },
  description: 'A comprehensive guide to building applications with AI-native principles',
  keywords: ['AI', 'AI-Native', 'Development', 'Book', 'Programming', 'Machine Learning'],
  authors: [{ name: 'AI Development Expert' }],
  creator: 'AI Development Expert',
  publisher: 'AI-Native Publishing',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://ai-native-book.vercel.app',
    title: 'AI-Native Driven Development',
    description: 'A comprehensive guide to building applications with AI-native principles',
    siteName: 'AI-Native Driven Development',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI-Native Driven Development',
    description: 'A comprehensive guide to building applications with AI-native principles',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col bg-background">
            <Navigation />
            <div className="flex-1">
              {children}
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}