import { notFound } from "next/navigation"
import { isLang, type Lang } from "@/lib/languages"
import en from "./en"
import it from "./it"
import type { Content } from "./types"
import zhHans from "./zh-hans"
import zhHant from "./zh-hant"

const all: Record<Lang, Content> = { en, "zh-hans": zhHans, "zh-hant": zhHant, it }

export type LangParams = { params: Promise<{ lang: string }> }

/** Reads the language from the address and returns its text. */
export async function getContent({ params }: LangParams) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  return { lang, text: all[lang] }
}
