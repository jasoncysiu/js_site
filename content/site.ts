// Links and posts, shared by all languages.
export const links = {
  substack: "https://substack.com/@jasoncysiu",
  linkedin: "https://www.linkedin.com/in/jasoncysiu/",
  heidi: "https://www.heidihealth.com/",
  lvmh: "https://www.lvmh.com/",
  infineon: "https://www.infineon.com/",
  monash: "https://www.monash.edu/",
  paper: "https://arxiv.org/abs/2307.00756v1",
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
