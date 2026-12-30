// Links and posts, shared by all languages.
export const links = {
  substack: "https://substack.com/@jasoncysiu",
  linkedin: "https://www.linkedin.com/in/jasoncysiu/",
  heidi: "https://www.heidihealth.com/",
  lvmh: "https://www.lvmh.com/",
  infineon: "https://www.infineon.com/",
  monash: "https://www.monash.edu/",
  paper: "https://arxiv.org/abs/2307.00756v1",
  seriesA: "https://www.startupdaily.net/topic/funding/medtech-heidi-health-raises-10-million-series-a/",
  seriesC: "https://www.bloomberg.com/news/articles/2026-09-22/ai-startup-heidi-doubles-valuation-to-900-million-in-new-round",
  // One per language, so readers land on a page they can read.
  bassanoEn: "https://en.wikipedia.org/wiki/Bassano_del_Grappa",
  bassanoIt: "https://it.wikipedia.org/wiki/Bassano_del_Grappa",
  bassanoHant: "https://zh.wikipedia.org/zh-hk/%E5%B7%B4%E8%96%A9%E8%AB%BE-%E5%BE%B7%E7%88%BE%E6%A0%BC%E6%8B%89%E5%B8%95",
  bassanoHans: "https://zh.wikipedia.org/zh-cn/%E5%B7%B4%E8%96%A9%E8%AB%BE-%E5%BE%B7%E7%88%BE%E6%A0%BC%E6%8B%89%E5%B8%95",
  email: "mailto:jasoncysiu@gmail.com",
}

/** New posts come from here. See lib/posts.ts. */
export const feed = "https://jasoncysiu.substack.com/feed"

export type Post = { title: string; summary: string; date: string; url: string }

/** Shown only when Substack does not answer. */
export const savedPosts: Post[] = [
  {
    title: "Digital Health #1 Launching My Journey into Digital Health",
    summary: "Together, we can bridge the gap in Tech and Healthcare",
    date: "2024-09-25",
    url: "https://jasoncysiu.substack.com/p/digital-health-1-launching-my-journey",
  },
]
