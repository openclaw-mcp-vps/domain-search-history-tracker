import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Domain Search History Tracker — Stop Domain Sniping',
  description: 'Monitor domain availability checks across multiple registrars to detect and prevent domain sniping. Real-time alerts for domain investors, founders, and developers.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="6601330a-95fd-4f26-97d9-7bdac4a2a3d1"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
