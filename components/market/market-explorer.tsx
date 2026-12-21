"use client"
import { useEffect, useState } from "react"
import { pairs, type Pair } from "@/lib/market/pairs"
type Level = { price:number; size:number; timestamp:number }
type Quote = { pair:Pair; bid:number; ask:number; last:number; asks:Level[]; bids:Level[]; retrievedAt:string }
type Treasury = { date:string; year2:number; year10:number; source:string }
type Etf = { symbol:string; bid:number; ask:number; timestamp:string }
export function MarketExplorer() {
  const [pair,setPair] = useState<Pair>("BTC/USD")
  const [symbol,setSymbol] = useState<"SPY"|"QQQ">("SPY")
  const [revision,refresh] = useState(0)
  const [quote,setQuote] = useState<Quote|null>(null)
  const [treasury,setTreasury] = useState<Treasury|null>(null)
  const [etf,setEtf] = useState<Etf|null>(null)
  const [loading,setLoading] = useState(true)
  useEffect(()=>{
    const controller = new AbortController()
    setQuote(null);setTreasury(null);setEtf(null);setLoading(true)
    const read = async (path:string) => {
      const r = await fetch(path,{signal:controller.signal,cache:"no-store"})
      if (!r.ok) throw new Error("Unavailable")
      return r.json()
    }
    Promise.allSettled([
      read("/api/market/quotes?pair="+encodeURIComponent(pair)),
      read("/api/market/treasury"),
      read("/api/market/etf?symbol="+symbol)
    ]).then(([q,t,e])=>{
      if (controller.signal.aborted) return
      if(q.status==="fulfilled") setQuote(q.value)
      if(t.status==="fulfilled") setTreasury(t.value)
      if(e.status==="fulfilled") setEtf(e.value)
      setLoading(false)
    })
    return ()=>controller.abort()
  },[pair,symbol,revision])
  const unavailable = loading ? "Loading…" : "Source unavailable"
  return <section className="rounded-xl border border-zinc-700 bg-zinc-900/70 p-5 space-y-4">
    <h2 className="text-xl font-semibold">Market sources</h2>
    <button className="rounded border border-zinc-600 px-3 py-1" onClick={()=>refresh(x=>x+1)}>Refresh quotes</button>
    <div>
      <label>Kraken spot pair{" "}
        <select className="bg-zinc-800 rounded p-2" value={pair} onChange={e=>setPair(e.target.value as Pair)}>
          {Object.keys(pairs).map(p=><option key={p}>{p}</option>)}
        </select>
      </label>
      {quote && quote.pair===pair ? <>
        <p>Last {quote.last} · Bid {quote.bid} · Ask {quote.ask}</p>
        <p className="text-xs text-zinc-400">Kraken snapshot retrieved {quote.retrievedAt}</p>
        <div className="grid grid-cols-2 gap-4 font-mono text-sm">
          {[["Bids",quote.bids],["Asks",quote.asks]].map(([label,levels])=>
            <div key={label as string}><h3>{label as string} · price / size</h3>
              {(levels as Level[]).map((l,i)=><div key={i}>{l.price} / {l.size}</div>)}</div>)}
        </div>
      </> : <p role="status">{unavailable}</p>}
    </div>
    <div><h3>US Treasury par yields</h3>
      {treasury ? <p>2Y {treasury.year2}% · 10Y {treasury.year10}% · {treasury.date}</p> : <p>{unavailable}</p>}
    </div>
    <div><label>ETF{" "}<select value={symbol} className="bg-zinc-800 rounded p-2" onChange={e=>setSymbol(e.target.value as "SPY"|"QQQ")}>
      <option>SPY</option><option>QQQ</option></select></label>
      {etf && etf.symbol===symbol ? <p>IEX bid {etf.bid} · ask {etf.ask} · {etf.timestamp}</p> : <p>{unavailable}</p>}
    </div>
    <p className="text-xs text-zinc-400">Venue-specific snapshots. Quotes can change before execution. ETF quotes require configured market-data credentials.</p>
    <p className="text-xs text-zinc-400">PTN, PRN and WHZ have no verified public market quotes. Chain records and market prices require separate validation.</p>
  </section>
}
