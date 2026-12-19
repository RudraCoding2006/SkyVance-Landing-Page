import "./globals.css"
import type { ReactNode } from "react"

export const metadata = {
  title: "SkyVance Studio",
  description: "Custom apps, websites, ERPs, and tailored software built to your vision.",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head />
      <body>{children}</body>
    </html>
  )
}