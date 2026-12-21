import { NextRequest, NextResponse } from "next/server"
import { getEtf } from "@/lib/market/venues"
export const dynamic = "force-dynamic"
export async function GET(request: NextRequest) {
  const symbol = request.nextUrl.searchParams.get("symbol") || "SPY"
  if (symbol !== "SPY" && symbol !== "QQQ") return NextResponse.json({error:"Unsupported symbol"},{status:400})
  try { return NextResponse.json(await getEtf(symbol),{headers:{"Cache-Control":"no-store"}}) }
  catch { return NextResponse.json({error:"ETF data unavailable"},{status:503}) }
}
