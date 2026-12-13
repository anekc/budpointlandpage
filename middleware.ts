import { NextResponse, type NextRequest } from 'next/server'
import { LANG_COOKIE, isLang, localePath } from './app/i18n'

/**
 * English pages live at the bare path and Spanish ones under /es (see app/i18n.ts).
 *
 * - /en/...           → 308 to the bare path, so English has a single URL
 * - /es/...           → served as is
 * - ?lang=es | ?lang=en → 308 to that language without the parameter (the iOS app opens the legal pages this way)
 * - anything else     → Spanish for a visitor who chose it or whose browser prefers it, otherwise
 *                       English, rewritten onto the app/[lang] routes. Crawlers send no
 *                       preference, so they always index English here and Spanish under /es.
 */
export function middleware(req: NextRequest) {
  const url = req.nextUrl
  const { pathname } = url

  const fromQuery = url.searchParams.get('lang')
  if (isLang(fromQuery)) {
    const target = url.clone()
    target.pathname = localePath(fromQuery, pathname)
    target.searchParams.delete('lang')
    return NextResponse.redirect(target, 308)
  }

  if (pathname === '/en' || pathname.startsWith('/en/')) {
    const target = url.clone()
    target.pathname = localePath('en', pathname)
    return NextResponse.redirect(target, 308)
  }

  if (pathname === '/es' || pathname.startsWith('/es/')) return NextResponse.next()

  if (prefersSpanish(req)) {
    const target = url.clone()
    target.pathname = localePath('es', pathname)
    // Temporary: the answer depends on the visitor, so browsers and CDNs must not keep it
    const res = NextResponse.redirect(target, 307)
    res.headers.set('Vary', 'Cookie, Accept-Language')
    res.headers.set('Cache-Control', 'private, no-store')
    return res
  }

  const target = url.clone()
  target.pathname = `/en${pathname === '/' ? '' : pathname}`
  return NextResponse.rewrite(target)
}

function prefersSpanish(req: NextRequest): boolean {
  const chosen = req.cookies.get(LANG_COOKIE)?.value
  if (isLang(chosen)) return chosen === 'es'
  // The first language the browser lists, as the old client-side detection did with navigator.language
  const first = req.headers.get('accept-language')?.split(',')[0]?.trim().toLowerCase() ?? ''
  return first.startsWith('es')
}

export const config = {
  // Pages only: skip Next internals, files with an extension (robots.txt, sitemap.xml, images)
  // and the generated metadata images
  matcher: ['/((?!_next/|api/|.*\\..*|.*opengraph-image|icon).*)'],
}
