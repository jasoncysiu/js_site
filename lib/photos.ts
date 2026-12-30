import { existsSync } from "node:fs"
import { join } from "node:path"

/** True once you save the file in public/photos. Until then the page shows a plain tile. */
export const hasPhoto = (file: string) => existsSync(join(process.cwd(), "public", "photos", file))
