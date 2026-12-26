import Script from "next/script"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, CandlestickChart, CircleHelp, Globe2, Layers3, LockKeyhole, Workflow } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { MarketNewsFeed } from "@/components/market/market-news-feed"
import { Footer } from "@/components/footer"
import s from "./storefront.module.css"

const products = [
  { name: "Market intelligence", icon: CandlestickChart, badge: "Public research", body: "Follow publisher-sourced updates across crypto, FX, NGN and the global economy.", href: "#market-research", action: "Open market brief" },
  { name: "Portfolio modeling", icon: Layers3, badge: "Product preview", body: "Explore the design for comparing allocations, exposures and risk without committing capital.", href: "/deltaalpha", action: "Explore the platform" },
  { name: "Escrow & settlement", icon: Workflow, badge: "In development", body: "See how milestones, approvals and payment receipts are designed to connect. No funds are held or moved in the beta.", href: "/beta-disclaimer", action: "Read beta boundaries" },
]

export default function HomePage() {
  return <>
    <Navigation />
    <main className={s.main}>
      <section className={s.hero}>
        <div className={s.wrap + " " + s.heroGrid}>
          <div>
            <p className={s.kicker}><i aria-hidden="true" /> CONTROLLED PUBLIC BETA</p>
            <h1>Market intelligence.<br /><span>Evidence first.</span></h1>
            <p className={s.lead}>DeltaAlpha-Trade-Pro brings market research, portfolio modeling previews, and risk context together in one place. Part of the Whalez-AI Ecosystem.</p>
            <div className={s.actions}>
              <Link href="#market-research" className={s.primary}>Explore market research <ArrowRight size={18} aria-hidden="true" /></Link>
              <Link href="/login" className={s.secondary}>Sign in <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
            <p className={s.micro}>Research and simulations only. No live trading, custody or settlement.</p>
          </div>
          <aside className={s.glass} aria-label="DeltaAlpha platform overview">
            <div className={s.panelTop}>
              <div><p className={s.mono}>DELTAALPHA / PLATFORM</p><h2>Research workspace</h2></div>
              <img src="/brand/deltaalpha-whalez-icon-v1.png" width="54" height="54" alt="" className={s.mark} />
            </div>
            <div className={s.workspace}>
              <Link href="#market-research" className={s.workspaceRow}>
                <Globe2 size={21} aria-hidden="true" /><div><strong>Market brief</strong><small>Crypto, FX and macro headlines</small></div><ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/deltaalpha" className={s.workspaceRow}>
                <Layers3 size={21} aria-hidden="true" /><div><strong>Product previews</strong><small>Portfolio and risk workflows</small></div><ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/beta-disclaimer" className={s.workspaceRow}>
                <LockKeyhole size={21} aria-hidden="true" /><div><strong>Access &amp; limitations</strong><small>What the public beta does and doesn’t do</small></div><ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <div className={s.panelFoot}><span>Sources linked on every headline</span><span>NO LIVE EXECUTION</span></div>
          </aside>
        </div>
      </section>
      <div className={s.wrap}>
        <section id="product-surface" className={s.section} aria-labelledby="products-heading">
          <div className={s.intro}><p className={s.kicker}>PRODUCTS</p><h2 id="products-heading">What you can explore</h2><p>Each module shows whether it’s public research, a preview, or still in development.</p></div>
          <div className={s.cards}>
            {products.map(({name,icon:Icon,badge,body,href,action}) => <article key={name} className={s.card}>
              <div className={s.cardTop}><Icon size={23} aria-hidden="true" /><span>{badge}</span></div>
              <h3>{name}</h3><p>{body}</p>
              <Link href={href}>{action}<ArrowRight size={16} aria-hidden="true" /></Link>
            </article>)}
          </div>
        </section>
        <section id="evidence-integrity" className={s.section} aria-labelledby="evidence-heading">
          <div className={s.intro}><p className={s.kicker}>PUBLIC BETA TOOL</p><h2 id="evidence-heading">Verify evidence integrity</h2><p>Compare an AI output, report or work record with an independently supplied SHA-256 digest. Try the original and altered sample without an account.</p></div>
          <div className={s.actions}><a href="/evidence-check.html" className={s.primary}>Open evidence checker <ArrowRight size={18} aria-hidden="true" /></a></div>
        </section>
        <section id="market-research" className={s.section} aria-label="Market research"><MarketNewsFeed /></section>
        <section id="communications" className={s.trust} aria-labelledby="support-heading">
          <div><CircleHelp size={23} aria-hidden="true" /><h2 id="support-heading">Platform &amp; disclosures</h2><p>Read how the platform works, what the beta supports, and the risks to consider.</p></div>
          <div className={s.supportLinks}>
            <Link className={s.secondary} href="/about">About the ecosystem <ArrowUpRight size={16} aria-hidden="true" /></Link>
            <Link className={s.secondary} href="/risk-disclosure">Risk disclosure <ArrowUpRight size={16} aria-hidden="true" /></Link>
            <Link className={s.secondary} href="/legal">Legal center <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </section>
      </div>
    </main>
    {process.env.NEXT_PUBLIC_TIDIO_PUBLIC_KEY?.match(/^[a-zA-Z0-9_-]+$/) ? <Script id="tidio-widget" src={"https://code.tidio.co/"+process.env.NEXT_PUBLIC_TIDIO_PUBLIC_KEY+".js"} strategy="lazyOnload"/> : null}
    <Footer />
  </>
}
