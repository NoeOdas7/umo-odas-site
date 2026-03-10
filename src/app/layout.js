import './globals.css'
import ConditionalNavbar from '@/components/layout/ConditionalNavbar'
import ConditionalFooter from '@/components/layout/ConditionalFooter'

// ─── Métadonnées SEO du site ──────────────────────────────────────────────
export const metadata = {
  title: {
    default: 'Université Militante ODAS — Formation en ligne',
    template: '%s | UMO ODAS',
  },
  description: 'Programme de renforcement de capacités 100% en ligne pour les militant·es engagé·es pour l\'avortement sécurisé en Afrique.',
  keywords: ['ODAS', 'formation', 'militante', 'avortement sécurisé', 'Afrique', 'université en ligne'],
  authors: [{ name: 'Centre ODAS' }],
  openGraph: {
    title: 'Université Militante ODAS',
    description: 'Formation militante en ligne — Ensemble pour l\'avortement sécurisé',
    url: 'https://umo.centre-odas.org',
    siteName: 'UMO ODAS',
    locale: 'fr_FR',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <ConditionalNavbar />
        <main>
          {children}
        </main>
        <ConditionalFooter />
      </body>
    </html>
  )
}
