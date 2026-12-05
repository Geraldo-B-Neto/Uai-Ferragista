import type { Metadata, Viewport } from 'next'
import { Archivo } from 'next/font/google'
import { Footer } from '@/components/ui/Footer'
import { PageEffects } from '@/components/ui/PageEffects'
import { ShortcutBar } from '@/components/ui/ShortcutBar'
import { brand } from '@/lib/brand'
import { getConfigLoja } from '@/lib/sanity/data'
import '@/styles/tokens.css'
import '@/styles/globals.css'
import '@/styles/motion.css'

// Uma família variável só (peso + largura): um arquivo de fonte, auto-hospedado pelo next/font.
const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' })

export const metadata: Metadata = {
  // Na Vercel, sem NEXT_PUBLIC_SITE_URL, usa o domínio de produção do projeto (senão a prévia no WhatsApp quebra).
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000'),
  ),
  title: { default: `${brand.nome} — ${brand.fala}`, template: `%s | ${brand.nome}` },
  description: 'Material de construção e ferragens da fundação ao acabamento, com entrega na sua obra.',
  openGraph: { type: 'website', locale: 'pt_BR', siteName: brand.nome, images: [brand.logo.src] },
}

export const viewport: Viewport = {
  themeColor: '#022B9B',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const config = await getConfigLoja()
  return (
    <html lang="pt-BR" className={archivo.variable}>
      <body>
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        <main id="conteudo">{children}</main>
        <Footer config={config} />
        <ShortcutBar />
        <PageEffects />
      </body>
    </html>
  )
}
