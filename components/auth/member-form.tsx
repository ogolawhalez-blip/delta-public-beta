"use client";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { AuthCard } from "./auth-card";

type Mode="signup"|"login"|"verify";
const titles={signup:"Create your account",login:"Sign in",verify:"Verify your email"};
export function MemberForm({initial}:{initial:Mode}) {
  const [mode,setMode]=useState(initial);
  const [note,setNote]=useState("");
  const [busy,setBusy]=useState(false);
  const [email,setEmail]=useState("");
  useEffect(()=>{if(initial==="login" && new URLSearchParams(location.search).get("logout")==="local")setNote("Signed out on this device. Session revocation could not be confirmed.");},[initial]);
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if(busy)return;
    const form=new FormData(event.currentTarget);
    const action=(event.nativeEvent as SubmitEvent).submitter?.getAttribute("value")==="resend"?"resend":mode;
    const body=action==="resend"?{email}:action==="verify"?{email,code:form.get("code")}:{email,password:form.get("password")};
    setBusy(true);setNote("");
    try {
      const response=await fetch("/api/auth/"+action,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body),redirect:"error"});
      const data=await response.json();
      if(!response.ok){setNote(data.detail||"Please try again.");return;}
      if(action==="signup" && data.verification_required===true){
        setMode("verify");
        setNote(data.email_sent?"Check your email for the six-digit code.":"Delivery isn’t confirmed. Check your inbox or request a new code.");
      }else if(action==="resend" && data.request_processed===true){
        setNote("If verification is pending, check your inbox. Allow a minute between requests.");
      }else if((action==="login" && data.authenticated===true)||(action==="verify" && data.verified===true)){
        const next=new URLSearchParams(window.location.search).get("next")||"";
        window.location.assign(["/account","/dashboard","/trading"].includes(next)?next:"/dashboard");
      }else setNote("Unable to confirm the result. Try again.");
    }catch{setNote("Unable to connect. Please try again.");}finally{setBusy(false);}
  }
  const style="mt-2 block w-full rounded-lg border border-slate-600 bg-slate-950 p-3 text-base text-white";
  return <AuthCard title={titles[mode]} subtitle={mode==="signup"?"Use the email address on your beta invitation.":mode==="verify"?"Enter the code for your invited email address.":"Welcome back to your research workspace."}
    footer={<div className="flex flex-wrap gap-4 text-teal-300">{(["login","signup","verify"] as const).filter(m=>m!==mode).map(m=><Link key={m} href={"/"+m}>{titles[m]}</Link>)}<Link href="/">Markets</Link></div>}>
    <form method="post" action={"/api/auth/"+mode} onSubmit={submit} className="grid gap-5">
      <label>Email<input name="email" className={style} type="email" autoComplete="email" maxLength={254} required value={email} onChange={e=>setEmail(e.target.value)}/></label>
      {mode==="verify"?<label>Verification code<input key="code" className={style} name="code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required/></label>:
        <label>Password<input key="password" className={style} name="password" type="password" required minLength={mode==="signup"?8:1} maxLength={1024} autoComplete={mode==="signup"?"new-password":"current-password"}/></label>}
      {note&&<p role="status">{note}</p>}
      <button disabled={busy} type="submit" className="rounded-lg bg-teal-300 p-3 font-semibold text-slate-950">{busy?"Please wait…":titles[mode]}</button>
      {mode==="verify"&&<button type="submit" value="resend" formNoValidate disabled={busy}>Resend code</button>}
    </form>
  </AuthCard>
}
