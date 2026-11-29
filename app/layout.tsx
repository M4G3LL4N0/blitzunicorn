import "./globals.css"
import type { Metadata } from "next"
import { MotionBoot } from "@/components/motion/MotionBoot";

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: "/favicon.ico?v=2" },
      { url: "/favicon.svg?v=2", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png?v=2" }],
  },
  manifest: "/site.webmanifest?v=2",
  title: "BlitzUnicorn",
  description: "A premium venture operating system for turning startup ideas into proof, products, traction, and fundable momentum."
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="premium-motion">
      <body>
        <MotionBoot />{children}
      </body>
    </html>
  )
}
