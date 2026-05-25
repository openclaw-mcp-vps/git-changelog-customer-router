import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GitChangelog Router — Route changelog updates to affected customers automatically',
  description: 'Analyzes git commits and sends personalized changelog updates to customers using affected features. Built for B2B SaaS companies.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0e3b7a13-c9ae-4b8c-9eba-e1b75e4d9fe2"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
