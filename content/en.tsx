import { Heidi } from "@/components/heidi"
import type { Content } from "./types"

const content: Content = {
  role: <>AI forward deployment lead<br />at <Heidi /></>,
  description: "Jason Siu, AI forward deployment lead, APAC at Heidi Health.",
  readOnSubstack: "Read on Substack",
  allPosts: "All posts on Substack",
  email: "Email",
  sections: { writing: "Writing", now: "Now", more: "Elsewhere" },
  now: [
    ["Work", "I lead AI deployment work in APAC."],
    ["Off the clock", "I read strategy, economics, history, philosophy and psychology. I'm learning German and tennis. Table tennis is my sport."],
  ],
  about: {
    title: "About me",
    description: "About Jason Siu, AI forward deployment lead, APAC at Heidi Health.",
    name: "Jason Siu (蕭正源)",
    headline: "I help APAC health systems use AI to expand clinician capacity.",
    sub: "AI forward deployment lead at Heidi Health. Leading hospital AI rollouts across Australia and APAC.",
    story: [
      "Most hospitals have run an AI pilot. Far fewer have made one part of everyday care. The gap is rarely the technology. Rollouts stall between clinical, IT, procurement and governance teams, and no one owns the path to everyday use.",
      "That gap is my work. I lead enterprise rollouts of Heidi's clinical AI with clinicians, hospital IT and executives across Australia and APAC.",
      "I joined Heidi Health in 2024 at [Series A](seriesA), when it had 50 to 60 people. Today Heidi is at Series C, valued at [US$900M](seriesC), with more than 600 people, scaling annual recurring revenue from $1 million to $50 million in two years. It supports 2.8 million patient visits a week across 190 countries.",
      "I grew up in Hong Kong, where everything moves fast and sits close together. A gap year in Bassano del Grappa, Italy, in 2016 to 2017 made the world feel much bigger. It showed me that the same idea works differently in each place.",
      "I moved to Melbourne in 2019 and studied Computer Science at Monash University, double majors in Data Science & Enterprise Information Systems, minor in Economics."
    ],
    notes: ["I write field notes on ", "Substack", " about making the case, safety and approvals, fitting into the hospital, adoption in the workflow, scaling past the pilot and working with leaders."],
    languages: { title: "Languages", text: "English, Chinese (Cantonese, Mandarin), Italian (B1)" },
    experience: "Experience",
    jobs: [
      { companies: ["heidi"], role: "AI forward deployment lead, APAC", years: "2024 to now", text: "Leading AI deployment work in APAC. I joined at Series A, as one of the early people in the enterprise team." },
      { companies: ["lvmh", "infineon"], role: "Solution consultant", years: "Feb to Oct 2024", text: "Contracted to implement data analytics and enterprise systems (ERP), from pre-sales to delivery. I advised both companies on SaaS for their strategic expansion in Asia." },
      { companies: ["monash"], role: "Technical business analyst", years: "Before 2024", text: "Worked on process improvement in ERP (SAP) and data analytics in Power BI." },
      { companies: ["monash"], role: "AI researcher", years: "Before 2024", text: "Researched how people interact with on-device AI in smartphone apps, on a vacation research scholarship.", paper: "Read the paper" },
    ],
  },
  photos: { title: "Photos", description: "Photos by Jason Siu." },
}

export default content
