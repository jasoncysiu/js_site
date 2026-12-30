import Image from "next/image"
import { Flag } from "@/components/flag"
import { Footer } from "@/components/footer"
import { Jobs } from "@/components/jobs"
import { PageHeader } from "@/components/page-header"
import { getContent, type LangParams } from "@/content"
import { links } from "@/content/site"
import { pageMetadata } from "@/lib/metadata"
import portrait from "@/public/photos/me.jpg"
import "@/styles/subpage.css"

export async function generateMetadata(props: LangParams) {
  const { lang, text } = await getContent(props)
  return pageMetadata(lang, "about", `${text.about.title}, Jason Siu`, text.about.description)
}

/** Turns [text](name) into a link, and {hk}[text] into a place name with its flag. */
function richText(line: string) {
  return line.split(/((?:\{\w+\})?\[.+?\](?:\(\w+\))?)/).map((part, i) => {
    const [, flag, label, name] = part.match(/^(?:\{(\w+)\})?\[(.+)\](?:\((\w+)\))?$/) ?? []
    if (!label) return part
    const text = name ? (
      <a className="out" href={links[name as keyof typeof links]} target="_blank" rel="noopener">
        {label}
      </a>
    ) : (
      label
    )
    return (
      <span key={i} className={flag && "place"}>
        {flag && <Flag id={flag} />}
        {text}
      </span>
    )
  })
}

export default async function About(props: LangParams) {
  const { lang, text } = await getContent(props)
  const { about } = text
  const [before, link, after] = about.notes
  return (
    <div className="subpage about-page">
      <PageHeader lang={lang} title={about.title} glide="about-title" />
      <main>
        <section className="intro">
          <figure>
            <Image src={portrait} alt="Jason Siu" fill preload sizes="24rem" />
          </figure>
          <div>
            <h2>{about.name}</h2>
            <p className="headline">{about.headline}</p>
            <p className="sub">{about.sub}</p>
            <div className="prose">
              {about.story.map((block) =>
                typeof block === "string" ? (
                  <p key={block}>{richText(block)}</p>
                ) : (
                  <ul key={block[0]} className="points">
                    {block.map((point) => (
                      <li key={point}>{richText(point)}</li>
                    ))}
                  </ul>
                ),
              )}
              <p>
                {before}
                <a className="out" href={links.substack} target="_blank" rel="noopener">
                  {link}
                </a>
                {after}
              </p>
            </div>
          </div>
        </section>
        <section>
          <h2>{about.experience}</h2>
          <Jobs jobs={about.jobs} />
        </section>
        <section className="prose">
          <h2>{about.languages.title}</h2>
          <p>{about.languages.text}</p>
        </section>
      </main>
      <Footer />
    </div>
  )
}
