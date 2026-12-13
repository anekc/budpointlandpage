import type { Metadata } from 'next'

/**
 * Every page exists in both languages. English lives at the bare path (/privacy),
 * Spanish under /es (/es/privacy), so each language has its own indexable URL.
 * middleware.ts maps the bare paths onto the app/[lang] routes.
 */
export const LANGS = ['en', 'es'] as const
export type Lang = (typeof LANGS)[number]

export const SITE_URL = 'https://budpoint.app'

/** Cookie with the visitor's explicit choice (the ES/EN button), read by the middleware */
export const LANG_COOKIE = 'budpoint-lang'

export function isLang(value: unknown): value is Lang {
  return value === 'en' || value === 'es'
}

/** Path without its language prefix: /es/blog → /blog, /es → / */
export function stripLang(pathname: string): string {
  const stripped = pathname.replace(/^\/(en|es)(?=\/|$)/, '')
  return stripped === '' ? '/' : stripped
}

/** The URL of a page in one language: ('es', '/blog') → /es/blog, ('en', '/blog') → /blog */
export function localePath(lang: Lang, path: string): string {
  const bare = stripLang(path)
  if (lang === 'en') return bare
  if (bare === '/') return '/es'
  // Keep anchors on the home page attached to /es: /#faq → /es#faq
  return bare.startsWith('/#') ? `/es${bare.slice(1)}` : `/es${bare}`
}

/**
 * Title, description, canonical URL and hreflang links for one page.
 * Child metadata replaces openGraph as a whole, so it is rebuilt here for every page.
 */
export function pageMetadata(lang: Lang, path: string, { title, description }: { title: string; description: string }): Metadata {
  const url = localePath(lang, path)
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { en: localePath('en', path), es: localePath('es', path), 'x-default': localePath('en', path) },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Budpoint',
      type: 'website',
      locale: lang === 'es' ? 'es_MX' : 'en_US',
      alternateLocale: lang === 'es' ? 'en_US' : 'es_MX',
    },
    twitter: { card: 'summary_large_image', title, description },
  }
}

type PageText = Record<Lang, { title: string; description: string }>

/** generateMetadata for a route under app/[lang]: export const generateMetadata = routeMetadata('/privacy', {...}) */
export function routeMetadata(path: string, text: PageText) {
  return async ({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> => {
    const { lang } = await params
    const l: Lang = isLang(lang) ? lang : 'en'
    return pageMetadata(l, path, text[l])
  }
}
