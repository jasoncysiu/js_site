"use client"

import { useState } from "react"
import { Company } from "@/components/company"
import type { Content } from "@/content/types"
import { byMouse, useHoverDelay, useMedia } from "@/lib/pointer"

/** One stop per job. On laptops, resting the mouse on a job opens it. */
export function Jobs({ jobs }: { jobs: Content["about"]["jobs"] }) {
  const [open, setOpen] = useState<number | null>(0)
  const wide = useMedia("(min-width: 56.01rem)")
  const hover = useHoverDelay()

  return (
    <ul>
      {jobs.map((job, i) => (
        <li
          key={i}
          onPointerEnter={(e) => {
            if (wide && e.pointerType === "mouse") hover.start(() => setOpen(i))
          }}
          onPointerLeave={hover.cancel}
        >
          <div className="companies">
            {job.companies.map((id) => (
              <Company key={id} id={id} />
            ))}
          </div>
          <details open={open === i}>
            <summary
              onClick={(e) => {
                e.preventDefault()
                // a mouse click must not close what the hover opened
                setOpen(open === i && !(wide && byMouse(e)) ? null : i)
              }}
            >
              <b>{job.role}</b>
              <span className="years">{job.years}</span>
            </summary>
            <p>{job.text}</p>
          </details>
        </li>
      ))}
    </ul>
  )
}
