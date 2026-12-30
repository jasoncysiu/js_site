import Image from "next/image"
import icon from "@/content/heidi.png"
import { links } from "@/content/site"

/** A link to Heidi Health, with its icon on the left. The two never split across lines. */
export function Heidi() {
  return (
    <a className="heidi" href={links.heidi} target="_blank" rel="noopener">
      <Image src={icon} alt="" sizes="3rem" loading="eager" />
      <span className="out">Heidi Health</span>
    </a>
  )
}
