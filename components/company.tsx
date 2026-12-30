import Image from "next/image"
import heidi from "@/content/heidi.png"
import infineon from "@/content/logos/infineon.png"
import lvmh from "@/content/logos/lvmh.png"
import monash from "@/content/logos/monash.png"
import { links } from "@/content/site"

const companies = {
  heidi: { name: "Heidi Health", url: links.heidi, icon: heidi },
  lvmh: { name: "LVMH", url: links.lvmh, icon: lvmh },
  infineon: { name: "Infineon", url: links.infineon, icon: infineon },
  monash: { name: "Monash University", url: links.monash, icon: monash },
}

export type CompanyId = keyof typeof companies

/** A link to the company's site, with its icon on the left. */
export function Company({ id }: { id: CompanyId }) {
  const { name, url, icon } = companies[id]
  return (
    <a className="company" href={url} target="_blank" rel="noopener">
      <Image src={icon} alt="" sizes="3rem" loading="eager" />
      <span className="out">{name}</span>
    </a>
  )
}
