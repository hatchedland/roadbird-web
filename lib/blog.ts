import { readdirSync, readFileSync, existsSync } from 'node:fs'
import path from 'node:path'
import { Marked } from 'marked'

/**
 * Blog posts live in content/blog/<slug>.md. The review app in roadbird-blog-news commits them there.
 * Front matter is a small YAML subset with JSON-quoted values; anything else fails the build with the file name,
 * so a bad post never goes live half-broken.
 */
export interface Source { title: string; name: string; url: string }
/** A photo placed in the body, stored in public/img/blog. The credit is required by its licence. */
export interface PostImage { src: string; alt: string; width: number; height: number; credit: string; creditUrl: string; license: string; licenseUrl: string; source: string }
export interface Post {
  slug: string; title: string; description: string; date: string; pillar: string; keyword: string; readTimeMin: number
  sources: Source[]; images: PostImage[]; body: string
}

const DIR = path.join(process.cwd(), 'content', 'blog')
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/

export const PILLARS: Record<string, string> = {
  comparison: 'Comparison', route_guide: 'Route guide', news_explainer: 'News', ev_guide: 'EV guide',
  gear_safety: 'Gear & safety', heritage: 'Heritage', weekly_wrap: 'Weekly wrap',
}

function value(raw: string, file: string): unknown {
  try { return JSON.parse(raw) } catch { throw new Error(`${file}: front matter value is not JSON-quoted: ${raw}`) }
}

export function parseFrontMatter(text: string, file: string): { data: Record<string, unknown>; body: string } {
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!m) throw new Error(`${file}: missing front matter`)
  const data: Record<string, unknown> = {}
  let list: Record<string, unknown>[] | null = null
  for (const line of m[1].split('\n')) {
    if (!line.trim()) continue
    let k: RegExpMatchArray | null
    if ((k = line.match(/^([A-Za-z]\w*):\s*$/))) { list = []; data[k[1]] = list; continue }
    if ((k = line.match(/^([A-Za-z]\w*):\s+(.+)$/))) { data[k[1]] = value(k[2], file); list = null; continue }
    if (list && (k = line.match(/^ {2}- ([A-Za-z]\w*):\s+(.+)$/))) { list.push({ [k[1]]: value(k[2], file) }); continue }
    if (list && list.length && (k = line.match(/^ {4}([A-Za-z]\w*):\s+(.+)$/))) { list[list.length - 1][k[1]] = value(k[2], file); continue }
    throw new Error(`${file}: cannot read front matter line: ${line}`)
  }
  return { data, body: m[2] }
}

const str = (d: Record<string, unknown>, key: string, file: string): string => {
  const v = d[key]
  if (typeof v !== 'string' || !v.trim()) throw new Error(`${file}: "${key}" must be a non-empty string`)
  return v
}

export function toPost(text: string, file: string): Post {
  const { data, body } = parseFrontMatter(text, file)
  const slug = str(data, 'slug', file)
  if (!SLUG.test(slug) || `${slug}.md` !== path.basename(file)) throw new Error(`${file}: slug "${slug}" must match the file name`)
  const date = str(data, 'date', file)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) throw new Error(`${file}: date must be YYYY-MM-DD`)
  const readTimeMin = Number(data.readTimeMin)
  const sources = Array.isArray(data.sources) ? (data.sources as Record<string, unknown>[]).map((s) => ({
    title: String(s.title ?? ''), name: String(s.name ?? ''), url: String(s.url ?? ''),
  })).filter((s) => /^https?:\/\//.test(s.url)) : []
  const images = Array.isArray(data.images) ? (data.images as Record<string, unknown>[]).map((i) => {
    const img = {
      src: String(i.src ?? ''), alt: String(i.alt ?? '').trim(), width: Number(i.width) || 0, height: Number(i.height) || 0,
      credit: String(i.credit ?? ''), creditUrl: String(i.creditUrl ?? ''), license: String(i.license ?? ''), licenseUrl: String(i.licenseUrl ?? ''), source: String(i.source ?? ''),
    }
    if (!/^\/img\/blog\/[a-z0-9-]+\.(jpg|png|webp)$/.test(img.src)) throw new Error(`${file}: image src must be /img/blog/<name>.jpg|png|webp, got ${img.src}`)
    if (!existsSync(path.join(process.cwd(), 'public', img.src))) throw new Error(`${file}: image ${img.src} is missing from public/`)
    if (!img.alt || !img.credit || !img.license) throw new Error(`${file}: image ${img.src} needs alt, credit and license`)
    return img
  }) : []
  return {
    slug, date, sources, images,
    title: str(data, 'title', file),
    description: str(data, 'description', file),
    pillar: typeof data.pillar === 'string' ? data.pillar : 'news_explainer',
    keyword: typeof data.keyword === 'string' ? data.keyword : '',
    readTimeMin: Number.isFinite(readTimeMin) && readTimeMin > 0 ? Math.round(readTimeMin) : Math.max(1, Math.round(body.split(/\s+/).length / 200)),
    // The page shows the title itself, so a leading "# Title" in the body is dropped.
    body: body.replace(/^\s*# [^\n]*\n+/, ''),
  }
}

let cache: Post[] | null = null
/** All posts, newest first. Read once per build. */
export function getPosts(): Post[] {
  if (cache) return cache
  const files = existsSync(DIR) ? readdirSync(DIR).filter((f) => f.endsWith('.md')) : []
  cache = files.map((f) => toPost(readFileSync(path.join(DIR, f), 'utf8'), path.join('content/blog', f)))
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title))
  return cache
}

export const getPost = (slug: string) => getPosts().find((p) => p.slug === slug) ?? null

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string)

// Posts are machine-written, then reviewed: raw HTML is shown as text, only http(s) and site links survive,
// links to other sites open with rel="noopener", and only the post's own listed images are shown, each with its credit.
const isExternal = (href: string) => /^https?:\/\//i.test(href) && !/^https:\/\/roadbird\.app(\/|$)/i.test(href)
const ext = (href: string, text: string) => `<a href="${esc(href)}"${isExternal(href) ? ' rel="noopener" target="_blank"' : ''}>${esc(text)}</a>`

export function figureHtml(img: PostImage, eager = false) {
  const credit = img.source === 'unsplash'
    ? `Photo by ${ext(img.creditUrl, img.credit)} on ${ext('https://unsplash.com/?utm_source=roadbird&utm_medium=referral', 'Unsplash')}`
    : `Photo: ${img.creditUrl ? ext(img.creditUrl, img.credit) : esc(img.credit)}${img.source === 'wikimedia' ? ' / Wikimedia Commons' : ''}`
  const license = img.licenseUrl ? ext(img.licenseUrl, img.license) : esc(img.license)
  return `<figure class="post__figure"><img src="${esc(img.src)}" alt="${esc(img.alt)}"${img.width && img.height ? ` width="${img.width}" height="${img.height}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"><figcaption>${credit} · ${license}</figcaption></figure>`
}

export function renderPost(post: Post) {
  const byUrl = new Map(post.images.map((i) => [i.src, i]))
  let first = true
  const figure = (href: string) => {
    const img = byUrl.get(href)
    if (!img) return null
    const html = figureHtml(img, first)
    first = false
    return html
  }
  const md = new Marked({
    gfm: true,
    renderer: {
      html: ({ text }) => esc(text),
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens)
        const safe = /^(https?:\/\/|\/|#)/i.test(href) ? href : '#'
        return `<a href="${esc(safe)}"${title ? ` title="${esc(title)}"` : ''}${isExternal(safe) ? ' rel="noopener" target="_blank"' : ''}>${text}</a>`
      },
      // A paragraph that is only one of the post's images becomes a figure; any other image is shown as its alt text.
      paragraph(token) {
        const only = token.tokens?.length === 1 && token.tokens[0].type === 'image' ? token.tokens[0] : null
        const html = only ? figure((only as { href: string }).href) : null
        return html ?? false
      },
      image: ({ href, text }) => figure(href) ?? esc(text),
    },
  })
  return md.parse(post.body) as string
}

export const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
