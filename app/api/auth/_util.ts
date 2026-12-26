import "server-only";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { safeSession, verifyMemberSession, type Member } from "@/lib/auth/member-session";
const SETTINGS={httpOnly:true,sameSite:"lax" as const,path:"/",secure:true};
export const reply=(data:unknown,status=200)=>NextResponse.json(data,{status,headers:{"Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff"}});
export const unavailable=()=>reply({detail:"Account service unavailable. Please try again later."},503);
export const failed=(status:number)=>status===401?reply({detail:"Sign-in required."},401):status===403?reply({detail:"Account is not admitted."},403):status===429?reply({detail:"Too many attempts."},429):unavailable();
export async function sessionTokens(){const jar=await cookies();return{access:jar.get("access_token")?.value,refresh:jar.get("refresh_token")?.value};}
export async function clearSession(){const jar=await cookies();for(const k of ["access_token","refresh_token"])jar.set(k,"",{...SETTINGS,maxAge:0});}
export async function acceptTokens(data:unknown,expectedEmail?:string):Promise<Member|null>{
 if(!data || typeof data!=="object")return null;const d=data as Record<string,unknown>;
 if(!safeSession(d.access_token)||!safeSession(d.refresh_token,true)||d.token_type!=="Bearer"||typeof d.expires_in!=="number"||!Number.isInteger(d.expires_in)||d.expires_in<300||d.expires_in>3600)return null;
 const checked=await verifyMemberSession(d.access_token);if(!checked.ok || (expectedEmail!==undefined && checked.member.email!==expectedEmail))return null;
 const jar=await cookies(); jar.set("access_token",d.access_token,{...SETTINGS,maxAge:d.expires_in});jar.set("refresh_token",d.refresh_token,{...SETTINGS,maxAge:30*86400});return checked.member;
}
