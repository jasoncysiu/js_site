"use client"

import { type CSSProperties, useLayoutEffect, useRef, useState } from "react"

export type Section = "writing" | "now" | "more"

const lines: { name: Section; colour: string }[] = [
  { name: "writing", colour: "var(--red)" },
  { name: "now", colour: "var(--blue)" },
  { name: "more", colour: "var(--green)" },
]

const LEFT = 40 // where the station sits
const TURN = LEFT + 62 // where the lines turn
const BEND = 28 // corner radius
const SPEED = 1.2 // how far the train goes in a millisecond
const TRAIN = 40 // its length

type Line = { path: string; toEnd: string; ms: number; length: number; totalMs: number }
type Drawing = { scale: number; middle: number; lines: Line[] }

type Props = {
  open: Section | null // the section whose stops show
  focus: Section | null // the line you are on: it keeps its colour
  moved: boolean // false until you open another section, so nothing runs when the page loads
}

/** Laptops only: draws the three lines from the station to each section, and the train that runs along them. */
export function Branches({ open, focus, moved }: Props) {
  const svg = useRef<SVGSVGElement>(null)
  const [drawing, setDrawing] = useState<Drawing | null>(null)

  useLayoutEffect(() => {
    const main = svg.current?.closest("main")
    if (!main) return
    const draw = () => {
      const box = main.getBoundingClientRect()
      const scale = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16
      const centre = (stop: Element) => {
        const b = stop.getBoundingClientRect()
        return { x: (b.left - box.left) / scale + 10, y: (b.top - box.top) / scale + 10 }
      }
      const stops = [...main.querySelectorAll("section")].map((section) => [...section.querySelectorAll<HTMLElement>("li")])
      const middle = centre(stops[1][0]).y
      setDrawing({
        scale,
        middle,
        lines: stops.map((items, i) => {
          const { x, y: end } = centre(items[0])
          const last = centre(items[items.length - 1]).x
          const y = middle + (i - 1) * 11
          const way = Math.sign(end - y)
          // square turns with round corners
          const path =
            i === 1
              ? `M${LEFT} ${y}H${x}`
              : `M${LEFT} ${y}H${TURN - BEND}Q${TURN} ${y} ${TURN} ${y + way * BEND}V${end - way * BEND}Q${TURN} ${end} ${TURN + BEND} ${end}H${x}`
          // a round corner is about 19% shorter than a square one
          const branch = x - LEFT + Math.abs(end - y) - (i === 1 ? 0 : 0.754 * BEND)
          const length = branch + last - x
          // tell each stop when the train reaches it, and how long the ride to the next one takes
          items.forEach((item, n) => {
            const here = centre(item).x
            const next = items[n + 1] ? centre(items[n + 1]).x : here + 150
            item.style.setProperty("--at", `${Math.round((branch + here - x) / SPEED)}ms`)
            item.style.setProperty("--ride", `${Math.round((next - here) / SPEED)}ms`)
          })
          return { path, toEnd: `${path}H${last}`, ms: branch / SPEED, length, totalMs: (length + TRAIN) / SPEED }
        }),
      })
    }
    const observer = new ResizeObserver(draw)
    observer.observe(main)
    for (const section of main.querySelectorAll("section")) observer.observe(section)
    document.fonts.ready.then(draw)
    return () => observer.disconnect()
  }, [])

  const train = drawing && focus && drawing.lines[lines.findIndex((line) => line.name === focus)]

  return (
    <>
      <svg ref={svg} className="map" aria-hidden="true">
        {drawing && (
          <g transform={`scale(${drawing.scale})`}>
            {drawing.lines.map((line, i) => (
              <path key={i} className="track" d={line.path} />
            ))}
            {drawing.lines.map((line, i) => {
              const { name, colour } = lines[i]
              const state = focus && focus !== name ? "line off" : moved && open === name ? "line run" : "line"
              return <path key={name} className={state} d={line.path} pathLength={1} stroke={colour} style={{ animationDuration: `${line.ms}ms` }} />
            })}
            <g className="station" transform={`translate(${LEFT - 10} ${drawing.middle - 23})`}>
              <rect width="20" height="46" rx="10" />
              {lines.map(({ colour }, i) => (
                <line key={colour} stroke={colour} x1="7.5" x2="12.5" y1={12 + i * 11} y2={12 + i * 11} />
              ))}
            </g>
          </g>
        )}
      </svg>
      {train && (
        <svg className="map above" aria-hidden="true">
          <g transform={`scale(${drawing.scale})`}>
            <path
              key={focus}
              className="train"
              d={train.toEnd}
              strokeDasharray={`${TRAIN} ${train.length + TRAIN}`}
              style={{ "--from": TRAIN, "--to": -train.length, animationDuration: `${train.totalMs}ms` } as CSSProperties}
            />
          </g>
        </svg>
      )}
    </>
  )
}
