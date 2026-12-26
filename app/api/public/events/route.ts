import { NextResponse } from "next/server";
export const dynamic="force-dynamic";
export async function GET(){return NextResponse.json({status:"unavailable",events:[]},{status:503,headers:{"Cache-Control":"no-store"}})}
