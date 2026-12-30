import { Heidi } from "@/components/heidi"
import type { Content } from "./types"

const content: Content = {
  role: <>AI forward deployment lead<br />in <Heidi /></>,
  description: "Jason Siu, responsabile AI forward deployment, APAC, in Heidi Health.",
  readOnSubstack: "Leggi su Substack",
  allPosts: "Tutti gli articoli su Substack",
  email: "Email",
  sections: { writing: "Articoli", now: "Ora", more: "Altrove" },
  now: [
    ["Lavoro", "Guido i progetti di implementazione dell’AI nell’area APAC."],
    ["Fuori dal lavoro", "Leggo di strategia, economia, storia, filosofia e psicologia. Sto imparando il tedesco e il tennis. Il ping-pong è il mio sport."],
  ],
  about: {
    title: "Chi sono",
    description: "Chi è Jason Siu, responsabile AI forward deployment, APAC, in Heidi Health.",
    name: "Jason Siu (蕭正源)",
    headline: "Aiuto i sistemi sanitari dell’area APAC a usare l’AI per ampliare la capacità del personale clinico.",
    sub: "AI forward deployment lead in Heidi Health. Guido l’introduzione dell’AI negli ospedali in Australia e nell’area APAC.",
    story: [
      "La maggior parte degli ospedali ha provato un progetto pilota di AI. Molti meno ne hanno fatto una parte delle cure quotidiane. Il problema è raramente la tecnologia. I progetti si bloccano tra i team clinici, IT, acquisti e governance, e nessuno è responsabile del percorso verso l’uso quotidiano.",
      "Quel divario è il mio lavoro. Guido l’introduzione dell’AI clinica di Heidi nelle grandi organizzazioni, con personale clinico, IT ospedaliero e dirigenti, in Australia e nell’area APAC.",
      "Sono entrato in Heidi Health nel 2024, durante la fase [Series A](seriesA), quando contava da 50 a 60 persone. Oggi Heidi è alla Series C, valutata [900 milioni di dollari USA](seriesC), con più di 600 persone, e ha portato i ricavi ricorrenti annui da 1 a 50 milioni di dollari in due anni. Supporta 2,8 milioni di visite a settimana in 190 paesi.",
      "Ho passato l’infanzia a Hong Kong, dove tutto si muove in fretta e sta vicino. Un anno sabbatico a Bassano del Grappa, tra il 2016 e il 2017, mi ha fatto sembrare il mondo molto più grande. Mi ha mostrato che la stessa idea funziona in modo diverso in ogni luogo.",
      "Mi sono trasferito a Melbourne nel 2019 e ho studiato Computer Science alla Monash University, con doppio indirizzo in Data Science ed Enterprise Information Systems e un minor in Economics."
    ],
    notes: ["Scrivo appunti sul campo su ", "Substack", ": come costruire il caso, sicurezza e approvazioni, inserirsi nell’ospedale, adozione nel flusso di lavoro, andare oltre il progetto pilota e lavorare con i dirigenti."],
    languages: { title: "Lingue", text: "Inglese, cinese (cantonese, mandarino), italiano (B1)" },
    experience: "Esperienza",
    jobs: [
      { companies: ["heidi"], role: "Responsabile AI forward deployment, APAC", years: "Dal 2024 a oggi", text: "Guido i progetti di implementazione dell’AI nell’area APAC. Sono entrato in Heidi durante la fase Series A, tra le prime persone del team enterprise." },
      { companies: ["lvmh", "infineon"], role: "Solution consultant", years: "Da febbraio a ottobre 2024", text: "Incarico a contratto per implementare soluzioni di data analytics e sistemi aziendali (ERP), dalla prevendita alla consegna. Ho consigliato entrambe le aziende sul SaaS per la loro espansione strategica in Asia." },
      { companies: ["monash"], role: "Technical business analyst", years: "Prima del 2024", text: "Mi sono occupato di miglioramento dei processi nell’ERP (SAP) e di data analytics con Power BI." },
      { companies: ["monash"], role: "Ricercatore AI", years: "Prima del 2024", text: "Ho studiato l’interazione tra le persone e l’AI on-device nelle app per smartphone, con una borsa di ricerca.", paper: "Leggi l’articolo" },
    ],
  },
  photos: { title: "Foto", description: "Foto di Jason Siu." },
}

export default content
