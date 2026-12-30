import { ViewTransition, type ReactNode } from "react"

// The navy cover, or a title, glides between the home page and a subpage. styles/motion.css has the timing.
export function Glide({ name, children }: { name: "cover" | "about-title"; children: ReactNode }) {
  return (
    <ViewTransition
      name={name}
      share={{ "nav-forward": `${name} forward`, "nav-back": `${name} back`, default: "none" }}
      default="none"
    >
      {children}
    </ViewTransition>
  )
}
