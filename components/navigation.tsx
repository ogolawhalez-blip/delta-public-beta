"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

const publicLinks = [
  { href: "/#market-research", label: "Markets" },
  { href: "/#product-surface", label: "Products" },
  { href: "/#communications", label: "Disclosures" },
]
const accessLinks = [
  { href: "/login", label: "Sign in" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/beta-disclaimer", label: "Beta scope" },
]
const linkStyle = "rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-300"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  useEffect(() => {
    if (!isOpen) return
    const closeOnEscape = (e: KeyboardEvent) => { if (e.key === "Escape") setIsOpen(false) }
    window.addEventListener("keydown", closeOnEscape)
    return () => window.removeEventListener("keydown", closeOnEscape)
  }, [isOpen])
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-800 bg-[#080f1b]/95 backdrop-blur-xl">
    <nav aria-label="Main navigation" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex h-16 items-center justify-between gap-3">
        <Link href="/" onClick={() => setIsOpen(false)} className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-300">
          <img src="/brand/deltaalpha-whalez-icon-v1.png" alt="" width="34" height="34" className="h-[34px] w-[34px] shrink-0 rounded-lg border border-slate-700" />
          <span className="block min-w-0 leading-tight">
            <span className="block whitespace-nowrap text-sm font-semibold tracking-tight text-slate-50">DeltaAlpha-Trade-Pro</span>
            <span className="block text-[9px] uppercase tracking-[0.17em] text-slate-400">Whalez-AI Ecosystem</span>
          </span>
        </Link>
        <div className="hidden items-center gap-1 md:flex">{publicLinks.map((l) => <Link key={l.href} className={linkStyle} href={l.href}>{l.label}</Link>)}</div>
        <div className="flex shrink-0 items-center gap-1.5">
          <Link href="/login" className={linkStyle + " hidden sm:inline-block"} onClick={() => setIsOpen(false)}>Sign in</Link>
          <Link href="/beta-disclaimer" className={linkStyle + " hidden border border-slate-700 bg-slate-900 md:inline-block"}>Beta scope</Link>
          <button aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={isOpen} aria-controls="deltaalpha-mobile-nav" onClick={() => setIsOpen(!isOpen)} type="button" className="rounded-lg border border-slate-700 p-2 text-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-300 md:hidden">
            {isOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <div id="deltaalpha-mobile-nav" hidden={!isOpen} className="border-t border-slate-800 py-3 md:hidden">
        {[...publicLinks, ...accessLinks].map((l) => <Link key={l.href} className={linkStyle + " block min-h-[42px]"} href={l.href} onClick={() => setIsOpen(false)}>{l.label}</Link>)}
      </div>
    </nav>
  </header>
}
