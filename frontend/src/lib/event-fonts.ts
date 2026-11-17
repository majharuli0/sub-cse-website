import { JetBrains_Mono, Space_Grotesk } from "next/font/google"

/*
 * Extra faces for the conference and IUPC pages only (the rest of the site is Poppins). Loaded
 * from those pages, so other pages don't download them. Use with font-(family-name:--font-grotesk)
 * and font-(family-name:--font-code) inside an element that has `eventFonts`.
 */
const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
})

const code = JetBrains_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
})

export const eventFonts = `${grotesk.variable} ${code.variable}`
