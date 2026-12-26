import { SignOut } from "@/components/auth/sign-out";
import Link from "next/link";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { requireMember } from "@/lib/auth/require-member";
export const dynamic="force-dynamic";
export default async function DashboardPage(){
 const member=await requireMember("/dashboard");
 return <><Navigation/><main className="min-h-screen px-6 py-28 max-w-5xl mx-auto"><h1 className="text-3xl font-semibold">DeltaAlpha-Trade-Pro dashboard</h1><p className="mt-4">Signed in as {member.email}</p><p>Risk classification: {member.risk_tier}. Verification: {member.verification_level}.</p><section className="glass-panel mt-8 rounded-xl p-6"><h2 className="text-xl font-semibold">Account services</h2><p>Verified account profile is available. Portfolio holdings, wallet balances, transaction activity and execution remain unavailable; no synthetic records are displayed.</p><Link href="/account" className="underline">Account profile</Link><br/><Link href="/deltaalpha" className="underline">Research sources</Link></section><SignOut/></main><Footer/></>
}
