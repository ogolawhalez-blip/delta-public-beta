import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyMemberSession } from "./member-session";
export async function requireMember(destination:"/dashboard"|"/account"|"/trading"){
 const token=(await cookies()).get("access_token")?.value;
 const result=await verifyMemberSession(token);if(!result.ok)redirect("/login?next="+encodeURIComponent(destination));return result.member;
}
