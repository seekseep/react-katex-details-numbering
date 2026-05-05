import type { Metadata } from 'next'
import 'katex/dist/katex.css'
import './globals.css'

export const metadata: Metadata = {
  title: 'KaTeX details numbering demo',
  description:
    'Demonstrates how KaTeX equation auto-numbering breaks inside collapsed <details> and how to fix it with a remark plugin.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}
