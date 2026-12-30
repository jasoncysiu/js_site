import Link from "next/link"
import { Footer } from "@/components/footer"
import { Glide } from "@/components/glide"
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
        <Glide name="cover">
          <header className="cover">
            <h1>
              Jason
              <br />
              Siu
            </h1>
            <div className="role">
              <p>{text.role}</p>
            </div>
            <Link className="about" href={href(lang, "about")} transitionTypes={["nav-forward"]}>
              <Glide name="about-title">
                <span className="label">{text.about.title}</span>
              </Glide>
              <span className="arrow">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2 10h15M11 3.5 17.5 10 11 16.5" />
                </svg>
              </span>
            </Link>
            <LanguageMenu lang={lang} />
          </header>
        </Glide>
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
        <Footer />
      </div>
    </div>
  )
}
