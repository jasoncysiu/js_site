import type { Metadata } from "next"
import { href, type Lang, languages, langs, type Page } from "./languages"

/** Title, description, and links that tell search engines about the other languages. */
export function pageMetadata(lang: Lang, page: Page, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: href(lang, page),
      languages: { ...Object.fromEntries(langs.map((l) => [languages[l].code, href(l, page)])), "x-default": href("en", page) },
    },
  }
}
