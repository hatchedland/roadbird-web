import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Footer, Nav } from '@/components/ui'
import { PILLARS, formatDate, getPost, getPosts, renderPost } from '@/lib/blog'

// A static export needs at least one path. With no posts yet, one placeholder renders the 404 page.
const EMPTY = '_none'
export const dynamicParams = false
export function generateStaticParams() {
  const posts = getPosts()
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: EMPTY }]
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug)
  if (!post) return { title: 'Not found', robots: { index: false } }
  const url = `/blog/${post.slug}`
  const hero = post.images[0]
  const cover = hero ? [{ url: hero.src, width: hero.width || undefined, height: hero.height || undefined, alt: hero.alt }] : undefined
  return {
    title: post.title,
    description: post.description,
    keywords: post.keyword ? [post.keyword] : undefined,
    alternates: { canonical: url },
    openGraph: { type: 'article', url, title: post.title, description: post.description, publishedTime: post.date, siteName: 'Roadbird', locale: 'en_IN', images: cover },
    twitter: { card: cover ? 'summary_large_image' : 'summary', title: post.title, description: post.description, images: cover?.map((i) => i.url) },
  }
}

export default async function Page({ params }: Props) {
  const post = getPost((await params).slug)
  if (!post) notFound()
  const others = getPosts().filter((p) => p.slug !== post.slug).slice(0, 3)
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.description,
    datePublished: post.date, inLanguage: 'en-IN', mainEntityOfPage: `https://roadbird.app/blog/${post.slug}`,
    image: post.images.map((i) => `https://roadbird.app${i.src}`),
    author: { '@type': 'Organization', name: 'Roadbird' }, publisher: { '@type': 'Organization', name: 'Roadbird', logo: 'https://roadbird.app/icon-512.png' },
  }
  return <><Nav here="/blog" />
    <main id="main" className="post">
      <article>
        <header className="post__head">
          <p className="post-meta"><Link className="post-pillar" href="/blog">{PILLARS[post.pillar] ?? 'Blog'}</Link><time dateTime={post.date}>{formatDate(post.date)}</time><span>{post.readTimeMin} min read</span></p>
          <h1>{post.title}</h1>
        </header>
        <div className="post__body" dangerouslySetInnerHTML={{ __html: renderPost(post) }} />
        {post.sources.length > 0 && <footer className="post__sources"><h2>Sources</h2><ul>{post.sources.map((s) => (
          <li key={s.url}><a href={s.url} rel="noopener" target="_blank">{s.title}</a>{s.name && <span> · {s.name}</span>}</li>))}</ul></footer>}
      </article>
      {others.length > 0 && <nav className="post__more" aria-label="More posts"><h2>More ride notes</h2><ul>{others.map((p) => (
        <li key={p.slug}><Link href={`/blog/${p.slug}`}>{p.title}</Link><span>{formatDate(p.date)}</span></li>))}</ul></nav>}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    </main><Footer /></>
}
