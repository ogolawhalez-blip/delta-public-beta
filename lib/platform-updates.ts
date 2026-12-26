const PUBLIC_ORIGIN = "https://www.deltaalpha-trade-pro.com"

export const platformUpdates = [
  {
    slug: "public-storefront",
    title: "DeltaAlpha’s public storefront and product pages redesigned",
    releasedAt: "2026-12-05T22:58:37.110Z",
    summary: "The public site now leads with publisher-linked market research, explains product availability, and makes risk disclosures easier to find. The dashboard still requires sign-in.",
    detail: "The redesign changes the public presentation. It does not enable trading, custody, or settlement.",
  },
  {
    slug: "branded-share-preview",
    title: "New DeltaAlpha logo and link preview",
    releasedAt: "2026-12-05T22:16:27.630Z",
    summary: "DeltaAlpha links now serve a branded share image and use the Whalez-AI whale-and-delta mark for browser tabs and home-screen icons.",
    detail: "Your messaging app may temporarily show an older preview if it has cached the link.",
  },
  {
    slug: "verification-page",
    title: "Email verification page restored",
    releasedAt: "2026-12-05T21:51:10.561Z",
    summary: "The public verification page now loads and shows the verification form. Existing sign-in and protected dashboard routes remain in place.",
    detail: "Restoring the page does not certify beta application receipt, verification-email delivery, or full onboarding.",
  },
] as const

export function platformNewsItems() {
  return platformUpdates.map((entry) => ({
    id: "platform:" + entry.slug,
    title: entry.title,
    url: PUBLIC_ORIGIN + "/updates#" + entry.slug,
    source: "DeltaAlpha-Trade-Pro",
    publishedAt: entry.releasedAt,
    category: "platform" as const,
    summary: entry.summary,
  }))
}
