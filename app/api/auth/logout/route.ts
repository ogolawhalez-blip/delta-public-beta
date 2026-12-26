import { authCall, publicOrigin, safeSession } from "@/lib/auth/member-session";
import { clearSession, reply, sessionTokens } from "../_util";
export async function POST(req:Request){
 if(!publicOrigin(req))return reply({detail:"Invalid request origin."},403);
 const {access,refresh}=await sessionTokens();await clearSession();
 if(!safeSession(access)&&!safeSession(refresh,true))return reply({local_signed_out:true,upstream_revocation_verified:false});
 const result=await authCall("/auth/logout",safeSession(refresh,true)?{refresh_token:refresh}: {},safeSession(access)?access:undefined);
 const verified=result.status===200 && (result.data as {ok?:unknown}|null)?.ok===true;
 return reply({local_signed_out:true,upstream_revocation_verified:verified},verified?200:503);
}
