import { LegalPage } from "@/components/legal/legal-page"

export default function Page() {
  return <LegalPage label="DeltaAlpha-Trade-Pro" title="What the beta includes" description="Read public research and explore product previews." sections={[
  {
    "title": "Market coverage",
    "body": [
      "Headlines link to their publishers. Updates can be delayed or unavailable. News is not a trading signal."
    ]
  },
  {
    "title": "Member access",
    "body": [
      "An invitation is required to create an account. Verify your email with the six-digit code before signing in."
    ]
  },
  {
    "title": "Limits",
    "body": [
      "Trading, deposits, custody and settlement are unavailable. Product previews do not move money."
    ]
  }
]} />
}
