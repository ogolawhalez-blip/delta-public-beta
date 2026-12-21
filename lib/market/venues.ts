import { pairs, type Pair } from "./pairs"
export { pairs, type Pair } from "./pairs"

function positive(value: unknown): number {
  if (typeof value !== "string" && typeof value !== "number") throw new Error("Invalid number")
  const n = Number(value)
  if (!Number.isFinite(n) || n <= 0) throw new Error("Invalid number")
  return n
}
export function parseMarket(pair: Pair, ticker: any, depth: any) {
  const key = pairs[pair][1]
  if (ticker?.error?.length || depth?.error?.length) throw new Error("Venue error")
  const t = ticker?.result?.[key], book = depth?.result?.[key]
  if (!t || !book || !Array.isArray(book.asks) || !Array.isArray(book.bids)) throw new Error("Pair unavailable")
  const levels = (rows: unknown[][]) => rows.slice(0, 10).map(r => ({price:positive(r[0]), size:positive(r[1]), timestamp:positive(r[2])}))
  const asks = levels(book.asks), bids = levels(book.bids)
  const last = positive(t.c?.[0])
  if (positive(t.b?.[0]) > positive(t.a?.[0])) throw new Error("Crossed ticker")
  if (asks.some((r,i)=>i>0 && r.price <= asks[i-1].price) || bids.some((r,i)=>i>0 && r.price >= bids[i-1].price)) throw new Error("Unsorted depth")
  const ask = asks[0]?.price, bid = bids[0]?.price
  if (!asks.length || !bids.length || bid >= ask) throw new Error("Invalid market")
  return {pair, ask, bid, last, asks, bids, venue:"Kraken", source:"https://api.kraken.com/0/public", kind:"venue-spot", retrievedAt:new Date().toISOString()}
}
export async function getMarket(pair: Pair) {
  const symbol = pairs[pair][0]
  const request = async (path: string) => {
    const r = await fetch("https://api.kraken.com/0/public/"+path, {cache:"no-store",signal:AbortSignal.timeout(8000)})
    if (!r.ok) throw new Error("Venue unavailable")
    return r.json()
  }
  const [ticker, depth] = await Promise.all([request("Ticker?pair="+symbol),request("Depth?pair="+symbol+"&count=10")])
  return parseMarket(pair,ticker,depth)
}
export function parseTreasury(xml: string) {
  if (/<!DOCTYPE|<!ENTITY/i.test(xml)) throw new Error("Invalid feed")
  const rows = [...xml.matchAll(/<m:properties>([\s\S]*?)<\/m:properties>/g)].map(m => {
    const field = (name:string) => m[1].match(new RegExp("<d:"+name+"(?:\\s[^>]*)?>([^<]+)</d:"+name+">"))?.[1]
    const date = field("NEW_DATE")?.slice(0,10)
    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error("Invalid date")
    const year2 = field("BC_2YEAR"), year10 = field("BC_10YEAR")
    return {date, year2: year2 === undefined ? NaN : Number(year2), year10: year10 === undefined ? NaN : Number(year10)}
  }).filter(r=>Number.isFinite(r.year2) && Number.isFinite(r.year10))
  if (!rows.length) throw new Error("No observations")
  return rows.sort((a,b)=>a.date.localeCompare(b.date)).at(-1)!
}
export async function getTreasury() {
  const year = new Date().getUTCFullYear()
  const source = "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value="+year
  const r = await fetch(source,{cache:"no-store",signal:AbortSignal.timeout(12000)})
  if (!r.ok) throw new Error("Treasury unavailable")
  return {...parseTreasury(await r.text()), source, kind:"daily-par-yield-percent"}
}
export async function getEtf(symbol: "SPY" | "QQQ") {
  const key = process.env.ALPACA_API_KEY, secret = process.env.ALPACA_API_SECRET
  if (!key || !secret) throw new Error("Market data credentials unavailable")
  const r = await fetch("https://data.alpaca.markets/v2/stocks/quotes/latest?feed=iex&symbols="+symbol,{
    headers:{"APCA-API-KEY-ID":key,"APCA-API-SECRET-KEY":secret},cache:"no-store",signal:AbortSignal.timeout(8000)})
  if (!r.ok) throw new Error("ETF feed unavailable")
  const q = (await r.json()).quotes?.[symbol]
  if (!q?.t || !Number.isFinite(Date.parse(q.t)) || Date.now() - Date.parse(q.t) > 900000 || Date.parse(q.t) > Date.now() + 60000) throw new Error("Quote unavailable or stale")
  return {symbol,bid:positive(q.bp),ask:positive(q.ap),timestamp:q.t,source:"Alpaca IEX",kind:"venue-quote"}
}
