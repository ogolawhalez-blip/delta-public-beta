import { authCall, publicOrigin } from "@/lib/auth/member-session";
import { boundedCredentials } from "./_input";
import { acceptTokens, failed, reply, unavailable } from "./_util";

export async function enroll(request: Request, action: "signup"|"verify"|"resend") {
  if (!publicOrigin(request)) return reply({detail:"Invalid request origin."},403);
  const {body,status} = await boundedCredentials(request);
  if (!body) return reply({detail:"Invalid request."},status);
  const email = typeof body.email==="string" ? body.email.trim().toLowerCase() : "";
  const {password,code} = body;
  const fields = action==="signup" ? ["email","password"] : action==="verify" ? ["email","code"] : ["email"];
  if (Object.keys(body).some(key=>!fields.includes(key)) || email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return reply({detail:"Check your email address and try again."},400);
  if (action==="verify") {
    if (typeof code!=="string" || !/^[0-9]{6}$/.test(code)) return reply({detail:"Enter the six-digit code."},400);
    const r=await authCall("/auth/verify-email",{email,code});
    if (r.status===400) return reply({detail:"The code is invalid or expired."},400);
    if (r.status!==200) return failed(r.status);
    return await acceptTokens(r.data,email) ? reply({verified:true}) : unavailable();
  }
  if (action==="resend") {
    const r=await authCall("/auth/resend-verification",{email});
    if (r.status!==200) return failed(r.status);
    return (r.data as {ok?:unknown}|null)?.ok===true ? reply({request_processed:true}) : unavailable();
  }
  if (typeof password!=="string" || Array.from(password).length<8 || password.length>1024)
    return reply({detail:"Use a password of at least eight characters."},400);
  const r=await authCall("/auth/signup",{email,password});
  if ([403,409].includes(r.status)) return reply({detail:"Check your invitation or sign in to your existing account."},403);
  if (r.status!==202) return failed(r.status);
  const d=r.data as Record<string,unknown>|null;
  if (d?.success!==true || d.verification_required!==true || d.email!==email || typeof d.email_sent!=="boolean") return unavailable();
  return reply({verification_required:true,email_sent:d.email_sent},202);
}
