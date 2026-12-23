import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { LXGW_WenKai_TC, Noto_Sans_TC, Nunito } from 'next/font/google'
import './globals.css'

const wenkai = LXGW_WenKai_TC({
  weight: ['400', '700'],
  variable: '--font-wenkai',
  preload: false,
})
const nunito = Nunito({ subsets: ['latin'], variable: '--font-nunito' })
const notoSansTC = Noto_Sans_TC({
  weight: ['500', '700'],
  variable: '--font-noto-tc',
  preload: false,
})

export const metadata: Metadata = {
  title: 'Merry Christmas',
  description: 'A twinkling Christmas tree with gifts waiting to be opened.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#b9161f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${wenkai.variable} ${nunito.variable} ${notoSansTC.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
