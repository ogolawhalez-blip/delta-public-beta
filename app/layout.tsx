import type React from "react"
import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import "./globals.css"


const publicSite = new URL("https://www.deltaalpha-trade-pro.com")
const previewTitle = "DeltaAlpha-Trade-Pro | Whalez-AI Ecosystem"
const previewDescription =
  "Explore AI-powered market research, portfolio modeling, and product previews in the controlled public beta."
const previewImage = "/brand/deltaalpha-whalez-share-v1.jpg"

export const metadata: Metadata = {
  metadataBase: publicSite,
  title: previewTitle,
  description: previewDescription,
  generator: "Whalez-AI",
  applicationName: "DeltaAlpha-Trade-Pro",
  icons: {
    icon: [
      { url: "/favicon.ico?v=brand1", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/brand/deltaalpha-whalez-icon-v1.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico?v=brand1",
    apple: [{ url: "/brand/deltaalpha-whalez-apple-v1.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    siteName: "DeltaAlpha-Trade-Pro",
    title: previewTitle,
    description: previewDescription,
    images: [
      {
        url: previewImage,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "DeltaAlpha-Trade-Pro and Whalez-AI: a turquoise whale framed by a delta symbol",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: previewTitle,
    description: previewDescription,
    images: [previewImage],
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0d1117",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
