import { LegalPage } from "@/components/legal/legal-page"

export default function Page() {
  return <LegalPage label="DeltaAlpha-Trade-Pro" title="About DeltaAlpha-Trade-Pro" description="A market research workspace from Whalez-AI." sections={[
  {
    "title": "Follow the markets",
    "body": [
      "Explore currency, crypto and economic headlines in one place. Open a headline to read the original publisher\u2019s report."
    ]
  },
  {
    "title": "Research at your pace",
    "body": [
      "Compare reporting across topics and explore how portfolio models work. Previews use examples and do not place orders."
    ]
  },
  {
    "title": "Beta accounts",
    "body": [
      "Public research is open to everyone. Invited members can create an account with their approved email address."
    ]
  }
]} />
}
