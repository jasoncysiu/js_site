import Image from "next/image"
import { Jobs } from "@/components/jobs"
import { PageHeader } from "@/components/page-header"
import { getContent, type LangParams } from "@/content"
import { pageMetadata } from "@/lib/metadata"
import portrait from "@/public/photos/me.jpg"
import "@/styles/subpage.css"

export async function generateMetadata(props: LangParams) {
  const { lang, text } = await getContent(props)
  return pageMetadata(lang, "about", `${text.about.title}, Jason Siu`, text.about.description)
}

export default async function About(props: LangParams) {
  const { lang, text } = await getContent(props)
  return (
    <div className="subpage about-page">
      <PageHeader lang={lang} title={text.about.title} />
      <main>
        <section className="intro">
          <figure>
            <Image src={portrait} alt="Jason Siu" fill preload sizes="24rem" />
          </figure>
          <div>
            {text.about.intro.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </section>
        <section>
          <h2>{text.about.experience}</h2>
          <Jobs jobs={text.about.jobs} />
        </section>
      </main>
    </div>
  )
}
