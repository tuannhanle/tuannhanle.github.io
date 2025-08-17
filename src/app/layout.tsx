import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Pharma Web - Trang chủ',
  description: 'Website tĩnh được xây dựng với Next.js cho ngành dược phẩm',
  keywords: 'dược phẩm, y tế, sức khỏe, thuốc',
  authors: [{ name: 'Pharma Web Team' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi">
      <body className={inter.className}>
        <div className="min-h-screen bg-gray-50">
          {children}
        </div>
      </body>
    </html>
  )
}
