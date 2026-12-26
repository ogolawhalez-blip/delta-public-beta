import { NextResponse } from "next/server";
import { publicReferenceResponse } from "@/lib/market-data/public-reference";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export function GET(request: Request) {
 const result=publicReferenceResponse(request.url);
 return NextResponse.json(result.body,{status:result.status,headers:{"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
}
