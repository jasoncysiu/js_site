import { href, type Lang } from "@/lib/languages"
import { BackLink } from "./back-link"
import { Glide } from "./glide"

export function PageHeader({ lang, title, glide }: { lang: Lang; title: string; glide?: "about-title" }) {
  const heading = <h1>{title}</h1>
  return (
    <Glide name="cover">
      <header>
        <BackLink href={href(lang)} />
        {glide ? <Glide name={glide}>{heading}</Glide> : heading}
      </header>
    </Glide>
  )
}
