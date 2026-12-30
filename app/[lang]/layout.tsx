import type { Viewport } from "next"
import type { ReactNode } from "react"
import { getContent, type LangParams } from "@/content"
import { archivo } from "@/lib/fonts"
import { langs, languages } from "@/lib/languages"
import "@/styles/globals.css"
import "@/styles/motion.css"

export const viewport: Viewport = { themeColor: "#26335a" }
export const dynamicParams = false
export const generateStaticParams = () => langs.map((lang) => ({ lang }))

export default async function Layout({ children, params }: LangParams & { children: ReactNode }) {
  const { lang } = await getContent({ params })
  return (
    <html lang={languages[lang].code} className={archivo.variable}>
      <body>{children}</body>
    </html>
  )
}
