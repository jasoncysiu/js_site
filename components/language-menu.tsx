"use client"

import { useEffect, useRef } from "react"
import { href, type Lang, languages, langs } from "@/lib/languages"

/** On the home page only: the other pages follow the language picked here. + opens a short line with one stop per language. */
export function LanguageMenu({ lang }: { lang: Lang }) {
  const menu = useRef<HTMLDetailsElement>(null)

  // close on Escape or a click anywhere else
  useEffect(() => {
    const click = (e: MouseEvent) => {
      if (menu.current && !menu.current.contains(e.target as Node)) menu.current.open = false
    }
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !menu.current?.open) return
      menu.current.open = false
      menu.current.querySelector("summary")?.focus()
    }
    addEventListener("click", click)
    addEventListener("keydown", key)
    return () => {
      removeEventListener("click", click)
      removeEventListener("keydown", key)
    }
  }, [])

  // plain links: a new language means a new <html lang>, so the browser loads the page afresh
  return (
    <nav className="lang" aria-label="Language">
      <details ref={menu}>
        <summary>{languages[lang].name}</summary>
        <div>
          {langs.map((l) =>
            l === lang ? (
              <span key={l} aria-current="true">
                {languages[l].name}
              </span>
            ) : (
              <a key={l} lang={languages[l].code} hrefLang={languages[l].code} href={href(l)}>
                {languages[l].name}
              </a>
            ),
          )}
        </div>
      </details>
    </nav>
  )
}
