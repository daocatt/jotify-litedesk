import type { Metadata } from 'next'
import './globals.css'
import siteConfig from '../config/siteConfig.json'

export const metadata: Metadata = {
  title: siteConfig.site.title,
  description: siteConfig.site.description || 'Jotify Litedesk Bio Page',
  icons: {
    icon: siteConfig.site.favicon || '/fav.svg',
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=LXGW+WenKai+TC&display=swap" rel="stylesheet" />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
