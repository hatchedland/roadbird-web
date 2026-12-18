import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

/** A community rider who agreed to appear on the site: their first name and a square photo in public/img/riders. */
export type Rider = { name: string; photo: string }

/**
 * Read at build time from public/img/riders/riders.json, e.g. [{ "name": "Priya", "photo": "priya.jpg" }].
 * Only riders who said yes go in that file. Without it the site keeps its made-up riders, shown as letters.
 */
export function communityRiders(): Rider[] {
  const file = join(process.cwd(), 'public/img/riders/riders.json')
  if (!existsSync(file)) return []
  const list = JSON.parse(readFileSync(file, 'utf8')) as Rider[]
  return list.filter((r) => r.name && r.photo && existsSync(join(process.cwd(), 'public/img/riders', r.photo)))
    .map((r) => ({ name: r.name, photo: `/img/riders/${r.photo}` }))
}
