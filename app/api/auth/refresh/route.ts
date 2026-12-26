import { authCall, publicOrigin, safeSession } from "@/lib/auth/member-session";
import { acceptTokens, clearSession, failed, reply, sessionTokens, unavailable } from "../_util";
export async function POST(req:Request){
 if(!publicOrigin(req))return reply({detail:"Invalid request origin."},403);
 const {refresh}=await sessionTokens();if(!safeSession(refresh,true))return failed(401);
 const result=await authCall("/auth/refresh",{refresh_token:refresh});if(result.status!==200){await clearSession();return failed(result.status);}
 const member=await acceptTokens(result.data);if(!member){await clearSession();return unavailable();}return reply({authenticated:true,user:member});
}
