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
    ["Off the clock", "I read history, philosophy and psychology. I'm learning German and tennis. Table tennis is my sport."],
  ],
  about: {
    title: "About me",
    description: "About Jason Siu, AI forward deployment lead, APAC at Heidi Health.",
    name: "Jason Siu",
    headline: "I help APAC health systems use AI to expand clinician capacity.",
    sub: "AI forward deployment lead, APAC at Heidi Health",
    story: [
      "Most hospitals have run an AI pilot. Far fewer have made one part of everyday care. Rollouts stall between clinical, IT, procurement and governance teams, and no one owns the path to everyday use.",
      "I lead enterprise rollouts of Heidi's clinical AI with clinicians, hospital IT and executives across Australia and APAC.",
      "I joined Heidi Health in 2024 at [Series A](seriesA), when it had 50 to 60 people. Today it has more than 600.",
      [
        "Series C, valued at [US$900M](seriesC)",
        "$1 million to $50 million in annual recurring revenue in two years",
        "2.8 million patient visits a week across 190 countries",
      ],
      "I grew up in {hk}[Hong Kong], where everything moves fast and sits close together. A gap year in {it}[Bassano del Grappa](bassanoEn), near Venice, Italy, in 2016 to 2017 made the world feel much bigger. It showed me that the same idea works differently in each place.",
      "I studied Computer Science at {monash}[Monash University], majoring in Data Science and Business Information Systems, minoring in Economics. I am currently based in {au}[Melbourne]."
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
