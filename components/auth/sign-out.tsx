"use client";
import {useState} from "react";
export function SignOut(){
  const [message,setMessage]=useState("");
  return <><button className="mt-5 rounded-lg border p-2" onClick={async()=>{
    try {
      const r=await fetch("/api/auth/logout",{method:"POST",redirect:"error"});
      const d=await r.json();
      if(d.local_signed_out===true){window.location.replace(d.upstream_revocation_verified===true?"/login":"/login?logout=local");return;}
    }catch{}
    setMessage("Sign out failed. Please retry.");
  }}>Sign out</button><p role="status">{message}</p></>
}
