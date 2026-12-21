import { NextResponse } from "next/server"
import { ECB_URL, getReferences } from "@/lib/market/ecb"

export const dynamic = "force-dynamic"
export async function GET() {
  try {
    const observations = await getReferences()
    return NextResponse.json({ source: ECB_URL, kind: "daily-reference", observations }, { headers: { "Cache-Control": "no-store" } })
  } catch {
    return NextResponse.json({ error: "Reference data unavailable" }, { status: 503, headers: { "Cache-Control": "no-store" } })
  }
}
