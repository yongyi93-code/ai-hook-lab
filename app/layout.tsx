import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Hook Lab — 爆款开头生成器',
  description: '输入主题，选择平台，AI 一键生成 10 个不同风格的社交媒体爆款 Hook',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
