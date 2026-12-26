import { verifyMemberSession } from "@/lib/auth/member-session";
import { sessionTokens, failed, reply } from "../_util";
export async function GET(){const {access}=await sessionTokens();const result=await verifyMemberSession(access);return result.ok?reply(result.member):failed(result.status);}
