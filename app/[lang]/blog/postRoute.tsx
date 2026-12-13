import type { Metadata } from 'next'
import { isLang, pageMetadata, type Lang } from '../../i18n'
import { BlogPost } from './BlogPost'
import { posts } from './posts'

type Props = { params: Promise<{ lang: string }> }

async function langOf(params: Props['params']): Promise<Lang> {
  const { lang } = await params
  return isLang(lang) ? lang : 'en'
}

/**
 * Page and metadata for one post folder. Rendered on the server in the URL's language,
 * so crawlers get the Spanish article at /es/blog/posts/<slug>.
 */
export function postRoute(slug: string, ContentEs: React.ComponentType, ContentEn: React.ComponentType) {
  const post = posts.find(p => p.slug === slug)

  async function generateMetadata({ params }: Props): Promise<Metadata> {
    const lang = await langOf(params)
    if (!post) return {}
    const meta = pageMetadata(lang, `/blog/posts/${slug}`, { title: `${post.title[lang]} · Budpoint`, description: post.description[lang] })
    // Pages this deep do not inherit app/[lang]/opengraph-image, so it is named here
    const images = [{ url: `/${lang}/opengraph-image`, width: 1200, height: 630 }]
    return { ...meta, openGraph: { ...meta.openGraph, type: 'article', images }, twitter: { ...meta.twitter, images } }
  }

  async function Page({ params }: Props) {
    const lang = await langOf(params)
    const Content = lang === 'es' ? ContentEs : ContentEn
    return <BlogPost slug={slug}><Content /></BlogPost>
  }

  return { generateMetadata, Page }
}
