import type { Metadata } from 'next'
import Link from 'next/link'
import { Footer, Top } from '@/components/ui'
import { PILLARS, formatDate, getPosts } from '@/lib/blog'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Two-wheeler news, comparisons, routes and riding guides for Indian riders, from the Roadbird crew.',
  alternates: { canonical: '/blog' },
}

export default function Page() {
  const posts = getPosts()
  return <><Top here="/blog" title="Ride notes" text="Launches, prices, comparisons and routes for riders in India, checked against the facts." />
    <main id="main" className="blog wrap">
      {posts.length === 0
        ? <p className="blog__empty">The first posts are on their way.</p>
        : <ul className="blog__list">{posts.map((p) => (
          <li key={p.slug}><Link className={`post-card${p.images[0] ? ' post-card--image' : ''}`} href={`/blog/${p.slug}`}>
            {p.images[0] && <img className="post-card__img" src={p.images[0].src} alt="" width={p.images[0].width || undefined} height={p.images[0].height || undefined} loading="lazy" decoding="async" />}
            <p className="post-meta"><span className="post-pillar">{PILLARS[p.pillar] ?? 'Post'}</span><time dateTime={p.date}>{formatDate(p.date)}</time><span>{p.readTimeMin} min read</span></p>
            <h2>{p.title}</h2><p>{p.description}</p>
          </Link></li>))}</ul>}
    </main><Footer /></>
}
