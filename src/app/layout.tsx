import "./globals.css"
import type { ReactNode } from "react"

export const metadata = {
  title: "SkyVance Studio",
  description: "Design + Engineering for SaaS startups",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head />
      <body>{children}</body>
    </html>
  )
}