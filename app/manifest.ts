import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Jason Siu",
    short_name: "Jason Siu",
    start_url: "/",
    display: "standalone",
    background_color: "#f3f5f9",
    theme_color: "#26335a",
  }
}
