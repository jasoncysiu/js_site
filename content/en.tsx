import { Heidi } from "@/components/heidi"
import type { Content } from "./types"

const content: Content = {
  role: <>AI forward deployment lead<br />at <Heidi /></>,
  description: "Jason Siu, AI forward deployment lead, APAC at Heidi Health.",
  readOnSubstack: "Read on Substack",
  allPosts: "All posts on Substack",
  email: "Email",
  sections: { writing: "Writing", now: "Now", more: "Elsewhere" },
  now: ["Leading AI deployment work in APAC", "Learning [one thing]"],
  about: {
    title: "About me",
    description: "About Jason Siu, AI forward deployment lead, APAC at Heidi Health.",
    intro: [
      "I’m the AI forward deployment lead, APAC at Heidi Health. [One sentence on how you got into this work.]",
      "[One or two sentences on where you live and what you do outside work.]",
    ],
    experience: "Experience",
    jobs: [
      { companies: ["heidi"], role: "AI forward deployment lead, APAC", years: "[Year] to now", text: "Leading AI deployment work in APAC. [One sentence on what you do in a normal week.]" },
      { companies: ["lvmh", "infineon"], role: "Solution consultant", years: "Feb to Oct 2024", text: "Contract role. [One sentence on what you did there.]" },
      { companies: ["monash"], role: "Technical business analyst", years: "[Year] to [year]", text: "[One sentence on what you did there.]" },
    ],
  },
  photos: { title: "Photos", description: "Photos by Jason Siu." },
}

export default content
