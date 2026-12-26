import { NextResponse } from "next/server";
export async function POST(){return NextResponse.json({accepted:false,detail:"Beta requests are not being collected in this release."},{status:503,headers:{"Cache-Control":"no-store"}})}
