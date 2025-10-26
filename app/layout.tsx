import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Figma Assignment - Dashboard',
  description: 'A beautiful dashboard with tabs and gallery widgets',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
