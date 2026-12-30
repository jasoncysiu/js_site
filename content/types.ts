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
  now: string[]
  about: {
    title: string
    description: string
    intro: string[]
    experience: string
    jobs: { companies: CompanyId[]; role: string; years: string; text: string }[]
  }
  photos: { title: string; description: string }
}
