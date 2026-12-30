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
    story: string[]
    /** Text before the Substack link, the link, and the text after it. */
    notes: string[]
    languages: { title: string; text: string }
    experience: string
    jobs: { companies: CompanyId[]; role: string; years: string; text?: string }[]
  }
  photos: { title: string; description: string }
}
