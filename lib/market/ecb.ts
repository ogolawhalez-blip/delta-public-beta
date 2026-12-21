export const ECB_URL = "https://www.ecb.europa.eu/stats/eurofxref/eurofxref-hist-90d.xml"
export type Reference = { date: string; usdPerEur: number }

export function parseEcb(xml: string): Reference[] {
  if (xml.length > 2_000_000 || /<!DOCTYPE|<!ENTITY/i.test(xml)) throw new Error("Invalid feed")
  const result: Reference[] = []
  const seen = new Set<string>()
  for (const match of xml.matchAll(/<Cube\s+time=['"](\d{4}-\d{2}-\d{2})['"]\s*>([\s\S]*?)<\/Cube>/g)) {
    const date = match[1]
    if (!Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date || seen.has(date)) throw new Error("Invalid date")
    const usd = [...match[2].matchAll(/<Cube\s+currency=['"]USD['"]\s+rate=['"]([\d.]+)['"]\s*\/>/g)]
    if (usd.length !== 1) throw new Error("Missing or duplicate USD")
    const rate = Number(usd[0][1])
    if (!Number.isFinite(rate) || rate <= 0) throw new Error("Invalid rate")
    seen.add(date)
    result.push({ date, usdPerEur: rate })
  }
  if (result.length < 2) throw new Error("Insufficient observations")
  return result.sort((a, b) => a.date.localeCompare(b.date))
}

export async function getReferences(): Promise<Reference[]> {
  const response = await fetch(ECB_URL, { signal: AbortSignal.timeout(8000), cache: "no-store" })
  if (!response.ok) throw new Error("Publisher unavailable")
  const xml = await response.text()
  const rows = parseEcb(xml)
  const age = Date.now() - Date.parse(rows[rows.length - 1].date)
  if (age < -86400000 || age > 7 * 86400000) throw new Error("Publisher data outside freshness window")
  return rows
}
