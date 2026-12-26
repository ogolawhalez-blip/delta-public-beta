import type { Metadata } from "next"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { platformUpdates } from "@/lib/platform-updates"
import s from "../storefront.module.css"

export const metadata: Metadata = {
  title: "Platform updates | DeltaAlpha-Trade-Pro",
  description: "Official release notes for the DeltaAlpha-Trade-Pro public beta.",
}

export default function UpdatesPage() {
  return <>
    <Navigation />
    <main className={s.main}>
      <section className={s.hero}><div className={s.wrap}>
        <p className={s.kicker}>DELTAALPHA-TRADE-PRO</p>
        <h1>Platform <span>updates.</span></h1>
        <p className={s.lead}>Release notes for changes to the public beta. These are platform notices, not market news or investment recommendations.</p>
      </div></section>
      <div className={s.wrap}>
        <section className={s.section} aria-label="Release notes">
          <div className={s.cards}>
            {platformUpdates.map((entry) => <article id={entry.slug} key={entry.slug} className={s.card} style={{scrollMarginTop:90}}>
              <time className={s.kicker} dateTime={entry.releasedAt}>
                {new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}).format(new Date(entry.releasedAt))}
              </time>
              <h2 className="my-3 text-lg font-semibold">{entry.title}</h2>
              <p>{entry.summary}</p><p>{entry.detail}</p>
            </article>)}
          </div>
          <div className={s.actions}><Link className={s.secondary} href="/#market-research">Back to market brief</Link><Link className={s.secondary} href="/beta-disclaimer">Public beta scope</Link></div>
        </section>
      </div>
    </main>
    <Footer />
  </>
}
