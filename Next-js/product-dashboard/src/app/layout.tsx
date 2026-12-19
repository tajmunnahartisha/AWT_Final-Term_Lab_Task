import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/custom_components/Navbar'

export const metadata: Metadata = {
  title: 'Product Inventory Dashboard',
  description: 'Manage products, stock and categories in one place',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="page">{children}</main>
      </body>
    </html>
  )
}