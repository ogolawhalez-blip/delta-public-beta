import Link from "next/link";
import { requireMember } from "@/lib/auth/require-member";
export const dynamic="force-dynamic";
export default async function TradingPage(){
 const member=await requireMember("/trading");
 return <main className="min-h-screen px-6 py-10"><h1 className="text-2xl font-semibold">Trading research</h1><p>Risk classification: {member.risk_tier}. Verification: {member.verification_level}.</p><p>Order execution, quotes and holdings are unavailable in this release.</p><Link href="/deltaalpha" className="underline">Explore official research sources</Link></main>
}
