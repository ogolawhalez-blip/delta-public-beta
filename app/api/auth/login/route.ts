import { authCall, publicOrigin } from "@/lib/auth/member-session";
import { acceptTokens, failed, reply, unavailable } from "../_util";
const MAX_BODY_BYTES=8192;
async function boundedCredentials(req:Request):Promise<{status:number; body:Record<string,unknown>|null}>{
 const media=req.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
 if(media!=="application/json")return{status:415,body:null};
 const length=req.headers.get("content-length");
 if(length!==null){if(!/^\d+$/.test(length))return{status:400,body:null};const n=Number(length);if(!Number.isSafeInteger(n)||n>MAX_BODY_BYTES)return{status:413,body:null};}
 if(!req.body)return{status:400,body:null};
 const reader=req.body.getReader(), decoder=new TextDecoder("utf-8",{fatal:true});
 let size=0,text="";
 try{
  while(true){const chunk=await reader.read();if(chunk.done)break;size+=chunk.value.length;
   if(size>MAX_BODY_BYTES){await reader.cancel().catch(()=>{});return{status:413,body:null};}
   text+=decoder.decode(chunk.value,{stream:true});
  }
  text+=decoder.decode();
  if(length!==null&&size!==Number(length))return{status:400,body:null};
  const value:unknown=JSON.parse(text);
  return value!==null&&typeof value==="object"&&!Array.isArray(value)?{status:200,body:value as Record<string,unknown>}:{status:400,body:null};
 }catch{await reader.cancel().catch(()=>{});return{status:400,body:null};}
}
export async function POST(req:Request){
 if(!publicOrigin(req))return reply({detail:"Invalid request origin."},403);
 const input=await boundedCredentials(req);if(!input.body)return reply({detail:input.status===413?"Request too large.":input.status===415?"JSON body required.":"Invalid request body."},input.status);
 const body=input.body;const email=typeof body?.email==="string"?body.email.trim().toLowerCase():"";const password=body?.password;
 if(email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||typeof password!=="string"||password.length<1||password.length>1024)return reply({detail:"Valid credentials required."},400);
 const result=await authCall("/auth/login",{email,password});if(result.status!==200)return failed(result.status);
 const member=await acceptTokens(result.data,email);return member?reply({authenticated:true,user:member}):unavailable();
}
