import type { ReactNode } from "react"
import type { CompanyId } from "@/components/company"

// Each language file must fill in all of this. The build stops if one is missing.
export type Content = {
  role: ReactNode
  description: string
  readOnSubstack: string
  allPosts: string
  email: string
  sections: { writing: string; now: string; more: string }
  /** Each item is a label, then the text. */
  now: string[][]
  about: {
    title: string
    description: string
    name: string
    headline: string
    sub: string
    /** Write a link as [text](name), where name is a key of `links` in site.ts. Put {hk}, {it}, {au} or {monash} before [text] for a flag or logo. A list inside the list shows as bullet points. */
    story: (string | string[])[]
    /** Text before the Substack link, the link, and the text after it. */
    notes: string[]
    languages: { title: string; text: string }
    experience: string
    /** `paper` is the label of the link to the research paper, shown after the text. */
    jobs: { companies: CompanyId[]; role: string; years: string; text?: string; paper?: string }[]
  }
  photos: { title: string; description: string }
}
