import "server-only";
import { z } from "zod";

const Profile = z.object({
  user_id:z.string().min(1).max(36).regex(/^[A-Za-z0-9:_-]+$/),
  email:z.email().max(254),
  risk_tier:z.enum(["R0","R1","R2","R3"]),
  verification_level:z.enum(["V0","V1","V2","V3"]),
  email_verified:z.literal(true),
  identity_verified:z.boolean(),
  beta_access_approved:z.literal(true),
});
export type Member = z.infer<typeof Profile>;
export type AuthResult = {ok:true; member:Member} | {ok:false; status:401|403|429|502|503};

export function safeSession(value:unknown, refresh=false): value is string {
  return typeof value==="string" && (refresh ? /^[A-Za-z0-9_-]{64}$/ : /^[A-Za-z0-9_-]{43}$/).test(value);
}
export function profile(value:unknown):Member|null {
  const parsed=Profile.safeParse(value);return parsed.success?parsed.data:null;
}
const methods = {"/auth/signup":"POST","/auth/verify-email":"POST","/auth/resend-verification":"POST","/auth/login":"POST","/auth/me":"GET","/auth/refresh":"POST","/auth/logout":"POST"} as const;
type Path=keyof typeof methods;
function config() {
  const origin=process.env.DELTA_AUTH_PRIVATE_ORIGIN;
  const id=process.env.DELTA_AUTH_CF_CLIENT_ID,secret=process.env.DELTA_AUTH_CF_CLIENT_SECRET;
  if(process.env.RUNPLANE_AUTH_ENABLED!=="true" || process.env.DELTA_PUBLIC_AUTH_RECERTIFIED!=="true" || process.env.DELTA_AUTH_CONTRACT!=="core-v1" || !origin || !id || !secret) return null;
  try {const url=new URL(origin); return url.protocol==="https:" && url.origin===origin && !url.username && !url.password ? {origin,id,secret}:null;} catch{return null;}
}
export function publicOrigin(request:Request){
  const expected=process.env.DELTA_AUTH_PUBLIC_ORIGIN || "https://www.deltaalpha-trade-pro.com";
  try{const url=new URL(expected);return url.origin===expected && url.protocol==="https:" && request.headers.get("origin")===expected;}catch{return false;}
}
export async function authCall(path:Path,body?:unknown,access?:string):Promise<{status:number; data:unknown}> {
  const c=config(); if(!c)return{status:503,data:null};
  try{
    const headers=new Headers({"Accept":"application/json","CF-Access-Client-Id":c.id,"CF-Access-Client-Secret":c.secret});
    if(access){if(!safeSession(access))return{status:401,data:null}; headers.set("Authorization","Bearer "+access);}
    if(body!==undefined)headers.set("Content-Type","application/json");
    const r=await fetch(c.origin+path,{method:methods[path],headers,body:body===undefined?undefined:JSON.stringify(body),cache:"no-store",redirect:"error",signal:AbortSignal.timeout(path==="/auth/signup" || path==="/auth/resend-verification" ? 15000 : 5000)});
    if(r.headers.has("cf-mitigated") || r.headers.get("content-type")?.split(";")[0].trim().toLowerCase()!=="application/json")return{status:502,data:null};
    if(!r.ok)return{status:[400,401,403,409,429].includes(r.status)?r.status:503,data:null};
    if(!r.body)return{status:502,data:null};
    const reader=r.body.getReader(); const decoder=new TextDecoder("utf-8",{fatal:true});let text="",size=0;while(true){const x=await reader.read();if(x.done)break;size+=x.value.length;if(size>16384){await reader.cancel();return{status:502,data:null};}text+=decoder.decode(x.value,{stream:true});}text+=decoder.decode();
    return{status:r.status,data:JSON.parse(text)};
  }catch{return{status:503,data:null};}
}
export async function verifyMemberSession(token:unknown):Promise<AuthResult>{
  if(!safeSession(token))return{ok:false,status:401};
  const result=await authCall("/auth/me",undefined,token);
  if(result.status!==200)return{ok:false,status:([401,403,429,502,503].includes(result.status)?result.status:502) as 401|403|429|502|503};
  const member=profile(result.data);return member?{ok:true,member}:{ok:false,status:502};
}
