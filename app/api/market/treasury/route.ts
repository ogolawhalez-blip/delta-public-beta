import { NextResponse } from "next/server"
import { getTreasury } from "@/lib/market/venues"
export const dynamic = "force-dynamic"
export async function GET() {
  try { return NextResponse.json(await getTreasury(),{headers:{"Cache-Control":"no-store"}}) }
  catch { return NextResponse.json({error:"Treasury data unavailable"},{status:503}) }
}
