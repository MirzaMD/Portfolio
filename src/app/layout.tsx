import type { Metadata } from "next"
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/lib/theme"
import AmbientFieldLoader from "@/components/AmbientFieldLoader"

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
})


const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
})

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
})

export const metadata: Metadata = {
  title: "Mirza Hussain — AI/ML & Full-Stack Engineer",
  description:
    "Portfolio of Mirza Hussain: AI/ML and full-stack engineer working with RAG, LLM agents, and production-ready ML pipelines.",
}

// Runs before hydration so the correct theme is set immediately —
// prevents a flash of the wrong theme on load.
const themeInitScript = `
(function () {
  try {
    var stored = window.localStorage.getItem("mh-theme");
    if (stored === "light" || stored === "dark") {
      document.documentElement.setAttribute("data-theme", stored);
      return;
    }
    var hour = new Date().getHours();
    var guess = hour >= 7 && hour < 19 ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", guess);
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "dark");
  }
})();
`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable} antialiased`}
      >
        <ThemeProvider>
          <AmbientFieldLoader />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
