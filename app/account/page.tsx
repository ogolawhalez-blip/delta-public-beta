import { SignOut } from "@/components/auth/sign-out";
import { requireMember } from "@/lib/auth/require-member";
export const dynamic="force-dynamic";
export default async function AccountPage(){
 const member=await requireMember("/account");
 return <main className="min-h-screen bg-black text-white px-6 py-10"><h1 className="text-3xl font-semibold">Account</h1><section className="mt-6 rounded-xl border border-zinc-800 p-5"><p>Signed in as {member.email}</p><p>Risk classification: {member.risk_tier}</p><p>Verification: {member.verification_level}</p><p>Identity verified: {member.identity_verified?"Yes":"No"}</p><p>Portfolio, balances and activity are unavailable until their authoritative services are certified.</p></section><SignOut/></main>
}
