import { NextRequest, NextResponse } from "next/server"
import { getMarket, pairs, type Pair } from "@/lib/market/venues"
export const dynamic = "force-dynamic"
export async function GET(request: NextRequest) {
  const pair = request.nextUrl.searchParams.get("pair") || "BTC/USD"
  if (!Object.prototype.hasOwnProperty.call(pairs,pair)) return NextResponse.json({error:"Unsupported pair"},{status:400})
  try { return NextResponse.json(await getMarket(pair as Pair),{headers:{"Cache-Control":"no-store"}}) }
  catch { return NextResponse.json({error:"Venue data unavailable"},{status:503}) }
}
