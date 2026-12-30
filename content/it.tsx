import { Heidi } from "@/components/heidi"
import type { Content } from "./types"

const content: Content = {
  role: <>AI forward deployment lead<br />in <Heidi /></>,
  description: "Jason Siu, responsabile AI forward deployment, APAC, in Heidi Health.",
  readOnSubstack: "Leggi su Substack",
  allPosts: "Tutti gli articoli su Substack",
  email: "Email",
  sections: { writing: "Articoli", now: "Ora", more: "Altrove" },
  now: ["Guido i progetti di implementazione dell’AI nell’area APAC", "Sto imparando [one thing]"],
  about: {
    title: "Chi sono",
    description: "Chi è Jason Siu, responsabile AI forward deployment, APAC, in Heidi Health.",
    intro: [
      "Sono responsabile AI forward deployment, APAC, in Heidi Health. [One sentence on how you got into this work.]",
      "[One or two sentences on where you live and what you do outside work.]",
    ],
    experience: "Esperienza",
    jobs: [
      { companies: ["heidi"], role: "Responsabile AI forward deployment, APAC", years: "Dal [Year] a oggi", text: "Guido i progetti di implementazione dell’AI nell’area APAC. [One sentence on what you do in a normal week.]" },
      { companies: ["lvmh", "infineon"], role: "Solution consultant", years: "Da febbraio a ottobre 2024", text: "Contratto a termine. [One sentence on what you did there.]" },
      { companies: ["monash"], role: "Technical business analyst", years: "Dal [Year] al [year]", text: "[One sentence on what you did there.]" },
    ],
  },
  photos: { title: "Foto", description: "Foto di Jason Siu." },
}

export default content
