import type { MetadataRoute } from 'next'
import { readdirSync } from 'node:fs'
import { join } from 'node:path'
import { LANGS, SITE_URL, localePath } from './i18n'

export const dynamic = 'force-static'

/** Every page in both languages, each entry pointing at its translation */
export default function sitemap(): MetadataRoute.Sitemap {
  // Every folder under app/[lang]/blog/posts is a published post
  const posts = readdirSync(join(process.cwd(), 'app/[lang]/blog/posts'), { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => `/blog/posts/${d.name}`)
  const paths = ['/', '/blog', ...posts, '/support', '/privacy', '/terms']
  return paths.flatMap(path => {
    const languages = Object.fromEntries(LANGS.map(l => [l, `${SITE_URL}${localePath(l, path)}`]))
    return LANGS.map(lang => ({ url: `${SITE_URL}${localePath(lang, path)}`, alternates: { languages } }))
  })
}
