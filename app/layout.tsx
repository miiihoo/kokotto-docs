import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ここっと - 心がほっとする、そっと気持ちを置けるメモスペース',
  description: '受験生・浪人生が弱音や小さな前進を安心して共有できる、心のつぶやきSNS',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  )
}






