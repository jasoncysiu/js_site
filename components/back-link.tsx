import Link from "next/link"

export function BackLink({ href }: { href: string }) {
  return (
    <Link className="back" href={href} transitionTypes={["nav-back"]}>
      <span className="arrow">
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 10H3M9 3.5 2.5 10 9 16.5" />
        </svg>
      </span>
      <span className="name">Jason Siu</span>
    </Link>
  )
}
