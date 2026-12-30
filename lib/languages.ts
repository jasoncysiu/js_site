export const languages = {
  en: { code: "en", name: "English" },
  "zh-hans": { code: "zh-Hans", name: "简体中文" },
  "zh-hant": { code: "zh-Hant", name: "繁體中文" },
  it: { code: "it", name: "Italiano" },
} as const

export type Lang = keyof typeof languages
export type Page = "" | "about" | "photos"

export const langs = Object.keys(languages) as Lang[]
export const isLang = (value: string): value is Lang => Object.hasOwn(languages, value)

/** The public address of a page: "/about" in English, "/it/about" in Italian. */
export function href(lang: Lang, page: Page = "") {
  return "/" + [lang === "en" ? "" : lang, page].filter(Boolean).join("/")
}
