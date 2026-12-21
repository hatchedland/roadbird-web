import { readdirSync, readFileSync, existsSync } from 'node:fs'
import path from 'node:path'
import { Marked } from 'marked'

/**
 * Blog posts live in content/blog/<slug>.md. The review app in roadbird-blog-news commits them there.
 * Front matter is a small YAML subset with JSON-quoted values; anything else fails the build with the file name,
 * so a bad post never goes live half-broken.
 */
export interface Source { title: string; name: string; url: string }
export interface Post {
  slug: string; title: string; description: string; date: string; pillar: string; keyword: string; readTimeMin: number
  sources: Source[]; body: string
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
  return {
    slug, date, sources,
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
// and links to other sites open with rel="noopener".
const md = new Marked({
  gfm: true,
  renderer: {
    html: ({ text }) => esc(text),
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens)
      const safe = /^(https?:\/\/|\/|#)/i.test(href) ? href : '#'
      const external = /^https?:\/\//i.test(safe) && !/^https:\/\/roadbird\.app(\/|$)/i.test(safe)
      return `<a href="${esc(safe)}"${title ? ` title="${esc(title)}"` : ''}${external ? ' rel="noopener" target="_blank"' : ''}>${text}</a>`
    },
    image: ({ text }) => esc(text),
  },
})

export const renderPost = (body: string) => md.parse(body) as string

export const formatDate = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
