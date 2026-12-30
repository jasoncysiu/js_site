import { feed, type Post, savedPosts } from "@/content/site"
import { type Lang, languages } from "./languages"

const HOUR = 60 * 60
const entities: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" }

/** Reads one tag from a feed item, with or without CDATA. */
function read(item: string, tag: string) {
  const raw = item.match(new RegExp(`<${tag}>([^]*?)</${tag}>`))?.[1].trim() ?? ""
  const cdata = raw.match(/^<!\[CDATA\[([^]*)\]\]>$/)
  if (cdata) return cdata[1].trim()
  return raw.replace(/&(?:#(\d+)|(\w+));/g, (all, code, name) => (code ? String.fromCodePoint(+code) : (entities[name] ?? all)))
}

export function parseFeed(xml: string): Post[] {
  return [...xml.matchAll(/<item>([^]*?)<\/item>/g)]
    .map(([, item]) => ({
      title: read(item, "title"),
      summary: read(item, "description"),
      date: read(item, "pubDate"),
      url: read(item, "link"),
    }))
    .filter((post) => post.title && post.url.startsWith("https://") && !Number.isNaN(Date.parse(post.date)))
}

/** The three newest Substack posts. The site checks for new ones at most once an hour. */
export async function getPosts(lang: Lang): Promise<Post[]> {
  let posts: Post[] = []
  try {
    const response = await fetch(feed, { next: { revalidate: HOUR }, signal: AbortSignal.timeout(8000) })
    if (response.ok) posts = parseFeed(await response.text())
    else console.warn(`Substack feed answered ${response.status}. Showing the saved posts.`)
  } catch (error) {
    console.warn("Could not read the Substack feed. Showing the saved posts.", error)
  }
  const month = new Intl.DateTimeFormat(languages[lang].code, { month: "long", year: "numeric", timeZone: "UTC" })
  return (posts.length ? posts : savedPosts).slice(0, 3).map((post) => ({ ...post, date: month.format(new Date(post.date)) }))
}
