import { SiteShell } from '../../components/SiteChrome'
import { routeMetadata } from '../../i18n'

export const generateMetadata = routeMetadata('/blog', {
  en: { title: 'Blog · Budpoint', description: 'Tips, news and guides about personal finance from the Budpoint team.' },
  es: { title: 'Blog · Budpoint', description: 'Tips, noticias y guías sobre finanzas personales del equipo de Budpoint.' },
})

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteShell>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {children}
      </div>
    </SiteShell>
  )
}
