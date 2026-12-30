import Image from "next/image"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { getContent, type LangParams } from "@/content"
import { pageMetadata } from "@/lib/metadata"
import { hasPhoto } from "@/lib/photos"
import "@/styles/subpage.css"

// Save each photo in public/photos under this name, and describe it in alt.
const photos = Array.from({ length: 9 }, (_, i) => ({ file: `0${i + 1}.jpg`, alt: `[Describe photo ${i + 1}]` }))

export async function generateMetadata(props: LangParams) {
  const { lang, text } = await getContent(props)
  return pageMetadata(lang, "photos", `${text.photos.title}, Jason Siu`, text.photos.description)
}

export default async function Photos(props: LangParams) {
  const { lang, text } = await getContent(props)
  return (
    <div className="subpage photos-page">
      <PageHeader lang={lang} title={text.photos.title} />
      <main>
        {photos.map(({ file, alt }) => (
          <figure key={file}>
            {hasPhoto(file) ? (
              <Image src={`/photos/${file}`} alt={alt} fill sizes="(max-width: 56rem) 50vw, 33vw" />
            ) : (
              <figcaption>{file}</figcaption>
            )}
          </figure>
        ))}
      </main>
      <Footer />
    </div>
  )
}
