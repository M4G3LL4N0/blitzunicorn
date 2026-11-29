import "./globals.css"
import type { Metadata } from "next"
import { MotionBoot } from "@/components/motion/MotionBoot";

export const metadata: Metadata = {
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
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
