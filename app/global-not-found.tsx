import type { Metadata } from "next"
import { BackLink } from "@/components/back-link"
import { Footer } from "@/components/footer"
import { archivo } from "@/lib/fonts"
import "@/styles/globals.css"
import "@/styles/subpage.css"
import "@/styles/motion.css"

export const metadata: Metadata = { title: "Page not found, Jason Siu" }

export default function NotFound() {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <div className="subpage not-found">
          <header>
            <BackLink href="/" />
            <h1>Not found</h1>
          </header>
          <main>
            <p>
              This page does not exist. Go back to the <a href="/">home page</a>.
            </p>
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
