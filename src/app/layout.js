import './globals.css'
import { Archivo, Schibsted_Grotesk } from 'next/font/google'

const archivo = Archivo({ subsets: ['latin'], weight: ['400', '600', '800'], variable: '--font-archivo', display: 'swap' })
const schibsted = Schibsted_Grotesk({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-schibsted', display: 'swap' })

export const metadata = {
  title: 'Shristi Sharan · Software Engineer · Ads × Health AI',
  description: 'Shristi Sharan, software engineer at Google building AI for ads, and open-source AI for healthcare and genomics.',
  openGraph: {
    title: 'Shristi Sharan · Software Engineer',
    description: 'Building AI for ads at Google, and open-source AI for healthcare and genomics.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${archivo.variable} ${schibsted.variable}`} style={{ scrollBehavior: 'smooth' }}>
      <body style={{ margin: 0, background: '#0E0E0C' }}>{children}</body>
    </html>
  )
}
