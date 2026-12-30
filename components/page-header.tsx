import { href, type Lang } from "@/lib/languages"
import { BackLink } from "./back-link"

export function PageHeader({ lang, title }: { lang: Lang; title: string }) {
  return (
    <header>
      <BackLink href={href(lang)} />
      <h1>{title}</h1>
    </header>
  )
}
