import Image from "next/image"
// Flags from flag-icons 7.2.3 (MIT), https://github.com/lipis/flag-icons
import au from "@/content/flags/au.svg"
import hk from "@/content/flags/hk.svg"
import it from "@/content/flags/it.svg"
import monash from "@/content/logos/monash.png"

const flags = { hk, it, au, monash }

/** A small flag or logo beside a name. The name says it all, so the picture has no alt text. */
export function Flag({ id }: { id: string }) {
  return <Image className="flag" src={flags[id as keyof typeof flags]} alt="" loading="eager" />
}
