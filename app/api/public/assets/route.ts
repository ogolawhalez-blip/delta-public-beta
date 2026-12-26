import { NextResponse } from "next/server";
export const dynamic="force-dynamic";
export async function GET(){return NextResponse.json({status:"research_only",asset_classes:["crypto","equity","fx","etf","index","commodity"],newly_registered:[],quotesAvailable:false},{headers:{"Cache-Control":"no-store"}})}
