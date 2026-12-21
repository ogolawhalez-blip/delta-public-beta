import { MarketExplorer } from "@/components/market/market-explorer"
import { ECB_URL, getReferences } from "@/lib/market/ecb"

export const dynamic = "force-dynamic"
export default async function TradingPage() {
  const rows = await getReferences().catch(() => null)
  const recent = rows?.slice(-30)
  const last = recent?.[recent.length - 1]
  const low = recent ? Math.min(...recent.map(r => r.usdPerEur)) : 0
  const high = recent ? Math.max(...recent.map(r => r.usdPerEur)) : 0
  const points = recent?.map((r, i) => `${i * 600 / Math.max(1, recent.length - 1)},${180 - 160 * (r.usdPerEur - low) / (high - low || 1)}`).join(" ")
  return <main className="min-h-screen bg-zinc-950 text-white p-6 space-y-6">
    <header><h1 className="text-2xl font-semibold">DeltaAlpha-Trade-Pro</h1>
      <p className="text-zinc-400">Market reference dashboard</p></header>
    <section className="rounded-xl border border-zinc-700 bg-zinc-900/70 p-5">
      <h2 className="text-lg font-medium">EUR/USD daily reference</h2>
      {last && recent ? <>
        <p className="text-2xl font-mono">{last.usdPerEur} USD per EUR</p>
        <p className="text-sm text-zinc-400">Observation date {last.date} · Daily reference rates</p>
        <svg viewBox="0 0 600 200" role="img" aria-label="Recent EUR/USD reference rates" className="w-full mt-4">
          <polyline points={points} fill="none" stroke="#34d399" strokeWidth="3" />
        </svg>
        <p className="text-xs text-zinc-400">Range {low}–{high} · Last {recent.length} observations</p>
      </> : <p role="status" className="text-amber-300">Publisher data unavailable. Please try again later.</p>}
      <a className="underline text-sm" href={ECB_URL}>European Central Bank source</a>
    </section>
    <MarketExplorer />
    <section className="rounded-xl border border-zinc-700 p-5">
      <h2 className="font-medium">Order entry</h2>
      <p className="text-sm text-zinc-400">Execution is disabled. Reference rates are informational and unsuitable for executing trades.</p>
    </section>
  </main>
}
