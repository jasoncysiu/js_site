import Link from "next/link"
import { LanguageMenu } from "@/components/language-menu"
import { MetroMap } from "@/components/metro-map"
import { getContent, type LangParams } from "@/content"
import { links } from "@/content/site"
import { href } from "@/lib/languages"
import { pageMetadata } from "@/lib/metadata"
import { getPosts } from "@/lib/posts"
import "@/styles/home.css"

export async function generateMetadata(props: LangParams) {
  const { lang, text } = await getContent(props)
  return pageMetadata(lang, "", "Jason Siu", text.description)
}

export default async function Home(props: LangParams) {
  const { lang, text } = await getContent(props)
  return (
    <div className="home">
      <div className="book">
        <header className="cover">
          <h1>
            Jason
            <br />
            Siu
          </h1>
          <div className="role">
            <p>{text.role}</p>
          </div>
          <Link className="about" href={href(lang, "about")}>
            {text.about.title}
          </Link>
          <LanguageMenu lang={lang} />
        </header>
        <MetroMap
          posts={await getPosts(lang)}
          links={links}
          photosHref={href(lang, "photos")}
          text={{
            sections: text.sections,
            now: text.now,
            readOnSubstack: text.readOnSubstack,
            allPosts: text.allPosts,
            photos: text.photos.title,
            email: text.email,
          }}
        />
      </div>
    </div>
  )
}
