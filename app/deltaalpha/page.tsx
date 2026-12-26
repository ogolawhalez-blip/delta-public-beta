import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowRight, BarChart3, Globe2, ShieldCheck } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import s from "../storefront.module.css"

export const metadata: Metadata = {
  title: "Platform & products | DeltaAlpha-Trade-Pro",
  description: "See what DeltaAlpha offers in the public beta and what is still being developed.",
}

export default function ProductPage() {
  return <>
    <Navigation />
    <main className={s.main}>
      <section className={s.hero}>
        <div className={s.wrap}>
          <Link href="/" className={s.secondary}><ArrowLeft size={16} aria-hidden="true" /> Back to DeltaAlpha</Link>
          <p className={s.kicker} style={{marginTop:24}}>PLATFORM &amp; PRODUCTS</p>
          <h1>Research, risk, and<br /><span>product previews.</span></h1>
          <p className={s.lead}>See what you can use today, what’s a preview, and what isn’t available for real-money activity.</p>
        </div>
      </section>
      <div className={s.wrap}>
        <section className={s.section} aria-labelledby="availability">
          <div className={s.intro}><p className={s.kicker}>AVAILABILITY</p><h2 id="availability">Know what you’re using</h2></div>
          <div className={s.cards}>
            <article className={s.card}>
              <div className={s.cardTop}><Globe2 size={23} aria-hidden="true" /><span>Public research</span></div>
              <h3>Market brief</h3>
              <p>Read attributed headlines across crypto, forex, NGN and the global economy. Open the original publisher for the full story. These are news items, not prices or trade signals.</p>
              <Link href="/#market-research">Open public market brief <ArrowRight size={16} aria-hidden="true" /></Link>
            </article>
            <article className={s.card}>
              <div className={s.cardTop}><BarChart3 size={23} aria-hidden="true" /><span>Product preview</span></div>
              <h3>Portfolio &amp; strategy modeling</h3>
              <p>The platform is designed to help users compare allocations, assess concentration and explore scenarios. Models and simulations do not represent real positions or guaranteed outcomes.</p>
              <Link href="/beta-disclaimer">Read the beta scope <ArrowRight size={16} aria-hidden="true" /></Link>
            </article>
            <article className={s.card}>
              <div className={s.cardTop}><ShieldCheck size={23} aria-hidden="true" /><span>In development</span></div>
              <h3>Escrow &amp; settlement</h3>
              <p>The design separates agreement milestones, permission to release funds, and evidence that a transfer completed. The public beta doesn’t create or execute any of those transfers.</p>
              <Link href="/risk-disclosure">Read risk disclosures <ArrowRight size={16} aria-hidden="true" /></Link>
            </article>
          </div>
        </section>
        <section className={s.trust} aria-labelledby="evidence-check"><div><h2 id="evidence-check">Evidence integrity checker</h2><p>Verify exact file bytes against a digest. Local processing, no account or payment.</p></div><div className={s.supportLinks}><a className={s.primary} href="/evidence-check.html">Open evidence checker <ArrowRight size={17} aria-hidden="true" /></a></div></section>
        <section className={s.trust} aria-labelledby="existing-account">
          <div><h2 id="existing-account">Already have access?</h2><p>Sign in through the existing account portal.</p></div>
          <div className={s.supportLinks}><Link className={s.primary} href="/login">Sign in <ArrowRight size={17} aria-hidden="true" /></Link></div>
        </section>
      </div>
    </main>
    <Footer />
  </>
}
