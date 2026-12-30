"use client"

import Link from "next/link"
import { type CSSProperties, type MouseEvent, type ReactNode, useEffect, useState } from "react"
import type { links, Post } from "@/content/site"
import type { Content } from "@/content/types"
import { byMouse, useHoverDelay, useMedia } from "@/lib/pointer"
import { Branches, type Section } from "./branches"

type Props = {
  posts: Post[]
  links: typeof links
  photosHref: string
  text: Pick<Content, "sections" | "now" | "readOnSubstack" | "allPosts" | "email"> & { photos: string }
}

/**
 * The home page map: one line per section.
 * Laptops show one section at a time. Narrow screens show all three.
 * The line you use keeps its colour and the other two turn grey.
 */
export function MetroMap({ posts, links, photosHref, text }: Props) {
  const wide = useMedia("(min-width: 74rem)")
  const [section, setSection] = useState<Section | null>("writing") // laptops: the open section
  const [picked, setPicked] = useState(false) // laptops: all colours show until you pick a line
  const [moved, setMoved] = useState(false) // true once another section has opened
  const [line, setLine] = useState<Section | null>(null) // narrow screens: the line you point at or tap
  const [post, setPost] = useState<number | null>(null)
  const restOnSection = useHoverDelay()
  const restOnPost = useHoverDelay()

  // start again when the window changes between the two layouts
  useEffect(() => {
    setSection("writing")
    setPicked(false)
    setMoved(false)
    setLine(null)
    setPost(null)
  }, [wide])

  const focus = wide ? (picked ? section : null) : line

  function show(next: Section | null) {
    setPicked(true)
    if (next !== section) setMoved(true)
    setSection(next)
    if (next !== "writing") setPost(null)
  }

  function clickPost(e: MouseEvent, i: number) {
    e.preventDefault()
    const mouse = byMouse(e)
    // on laptops, a mouse click must not close what the hover opened
    const next = post === i && !(wide && mouse) ? null : i
    setPost(next)
    if (wide) return
    // closing a post with a tap brings the colours back
    setLine(next === null && !mouse ? null : "writing")
  }

  function clickSection(e: MouseEvent, name: Section) {
    const target = e.target as Element
    const label = target.closest("h2")
    if (wide) {
      if (label) show(byMouse(e) || section !== name ? name : null)
    } else if (!target.closest("summary")) {
      // a second tap on the label brings the colours back
      setLine(label && line === name && !byMouse(e) ? null : name)
    }
  }

  const renderSection = (name: Section, stops: ReactNode) => (
    <section
      className={[name, section !== name && "closed", focus && focus !== name && "off"].filter(Boolean).join(" ")}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return
        if (wide) restOnSection.start(() => show(name))
        else setLine(name)
      }}
      onPointerLeave={restOnSection.cancel}
      onClick={(e) => clickSection(e, name)}
    >
      <h2>
        <button type="button" disabled={!wide} aria-expanded={wide ? section === name : undefined}>
          {text.sections[name]}
        </button>
      </h2>
      <ul>{stops}</ul>
    </section>
  )

  return (
    <main
      className={focus ? "page focus" : "page"}
      style={{ "--stops": posts.length + 1 } as CSSProperties} // fewer posts get wider columns
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return
        setPicked(false)
        setLine(null)
      }}
    >
      <Branches open={section} focus={wide ? focus : null} moved={moved} />
      {renderSection(
        "writing",
        <>
          {posts.map((p, i) => (
            <li key={i}>
              <details
                open={post === i}
                onPointerEnter={(e) => {
                  if (wide && e.pointerType === "mouse") restOnPost.start(() => setPost(i))
                }}
                onPointerLeave={restOnPost.cancel}
              >
                <summary onClick={(e) => clickPost(e, i)}>
                  <b>{p.title}</b>
                </summary>
                <div className="more-text">
                  <p>{p.summary}</p>
                  <p>
                    <small>{p.date}</small>{" "}
                    <a className="go out" href={p.url} target="_blank" rel="noopener">
                      {text.readOnSubstack}
                    </a>
                  </p>
                </div>
              </details>
            </li>
          ))}
          <li>
            <a href={links.substack} target="_blank" rel="noopener">
              <b className="out">{text.allPosts}</b>
            </a>
          </li>
        </>,
      )}
      {renderSection(
        "now",
        text.now.map(([label, line]) => (
          <li key={label}>
            <b>{label}</b>
            <p>{line}</p>
          </li>
        )),
      )}
      {renderSection(
        "more",
        <>
          <li>
            <Link href={photosHref} transitionTypes={["nav-forward"]}>
              <b>{text.photos}</b>
            </Link>
          </li>
          <li>
            <a href={links.linkedin} target="_blank" rel="noopener">
              <b className="out">LinkedIn</b>
            </a>
          </li>
          <li>
            <a href={links.email}>
              <b>{text.email}</b>
            </a>
          </li>
        </>,
      )}
    </main>
  )
}
