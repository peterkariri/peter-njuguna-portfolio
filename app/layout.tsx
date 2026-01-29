import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Navbar from "@/components/layout/navbar"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Peter Njuguna - Full-Stack Developer",
  description: "Innovative Full-Stack Developer crafting modern web experiences with cutting-edge technologies",
  keywords:
    "Peter Njuguna, Full-Stack Developer, React, Next.js, Python, Django, Web Development, CMS, WordPress, Project Management",
  authors: [{ name: "Peter Njuguna", url: "mailto:peternjugunaw25@gmail.com" }],
  openGraph: {
    title: "Peter Njuguna - Full-Stack Developer",
    description: "Innovative Full-Stack Developer crafting modern web experiences",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Peter Njuguna - Full-Stack Developer",
    description: "Innovative Full-Stack Developer crafting modern web experiences",
  },
  robots: {
    index: true,
    follow: true,
  },
  generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Navbar />
          <main className="pt-20">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  )
}
