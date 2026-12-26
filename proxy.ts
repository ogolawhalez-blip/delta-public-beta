import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyMemberSession } from "./lib/auth/member-session";
const protectedPaths=["/dashboard","/account","/trading"];
const privatePaths=["/founder","/founder-console","/internal","/mail"];
const under=(pathname:string,prefix:string)=>pathname===prefix || pathname.startsWith(prefix+"/");
export async function proxy(request:NextRequest){
 const {pathname}=request.nextUrl;
 if(privatePaths.some(p=>under(pathname,p)))return new NextResponse(null,{status:404,headers:{"Cache-Control":"no-store"}});
 if(protectedPaths.some(p=>under(pathname,p))){
   const result=await verifyMemberSession(request.cookies.get("access_token")?.value);
   if(!result.ok){const url=new URL("/login",request.url);url.searchParams.set("next",pathname);return NextResponse.redirect(url);}
 }
 return NextResponse.next();
}
export const config={matcher:["/dashboard/:path*","/account/:path*","/trading/:path*","/founder/:path*","/founder-console/:path*","/internal/:path*","/mail/:path*"]};
