import { authCall, publicOrigin } from "@/lib/auth/member-session";
import { acceptTokens, failed, reply, unavailable } from "../_util";
import {boundedCredentials} from "../_input";
export async function POST(req:Request){
 if(!publicOrigin(req))return reply({detail:"Invalid request origin."},403);
 const input=await boundedCredentials(req);if(!input.body)return reply({detail:input.status===413?"Request too large.":input.status===415?"JSON body required.":"Invalid request body."},input.status);
 const body=input.body;const email=typeof body?.email==="string"?body.email.trim().toLowerCase():"";const password=body?.password;
 if(email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||typeof password!=="string"||password.length<1||password.length>1024)return reply({detail:"Valid credentials required."},400);
 const result=await authCall("/auth/login",{email,password});if(result.status===401)return reply({detail:"Check your email and password."},401);if(result.status!==200)return failed(result.status);
 const member=await acceptTokens(result.data,email);return member?reply({authenticated:true,user:member}):unavailable();
}
