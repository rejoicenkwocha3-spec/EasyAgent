"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { NAV_ROLES } from "@/lib/content";

const resources = [
  ["Playbooks", "/case-studies"], ["Docs", "/docs"], ["Blog", "/blog"], ["What's new", "/changelog"], ["Chrome Extension", "/chrome-extension"],
];
const blogTopics = [["AI Productivity", "/blog?cat=AI%20Productivity"], ["AI Automation", "/blog?cat=AI%20Automation"], ["AI Tools", "/blog?cat=AI%20Tools"], ["AI Agents", "/blog?cat=AI%20Agents"]];

export default function Header({ loggedIn = false }: { loggedIn?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 8);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  const link = "rounded-full px-3 py-2 text-[15px] text-ink-2 transition hover:text-ink";
  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <div className={`mx-auto flex h-[64px] max-w-[1240px] items-center justify-between rounded-full px-4 transition-all duration-300 sm:px-6 ${scrolled ? "border border-ink/10 bg-cream/85 shadow-card backdrop-blur-xl" : "border border-transparent"}`}>
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          <Link href="/product" className={link}>Product</Link>
          <div className="group relative">
            <button className={`${link} inline-flex items-center gap-1`} aria-haspopup="true">Hire EasyAgent for <ChevronDown size={15} className="transition group-hover:rotate-180" /></button>
            <div className="invisible absolute left-1/2 top-full z-10 w-[560px] -translate-x-1/2 pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="card grid grid-cols-2 gap-x-4 p-3">
                {NAV_ROLES.map((r) => (<Link key={r.href} href={r.href} className="rounded-xl px-3 py-2 text-[15px] text-ink-2 hover:bg-moon hover:text-ink">{r.label}</Link>))}
                <Link href="/hire" className="col-span-2 mt-1 rounded-xl border-t border-ink/10 px-3 py-3 text-[15px] font-semibold hover:bg-moon">See every role →</Link>
              </div>
            </div>
          </div>
          <Link href="/pricing" className={link}>Pricing</Link>
          <Link href="/enterprise" className={link}>Enterprise</Link>
          <div className="group relative">
            <button className={`${link} inline-flex items-center gap-1`} aria-haspopup="true">Resources <ChevronDown size={15} className="transition group-hover:rotate-180" /></button>
            <div className="invisible absolute left-1/2 top-full z-10 w-60 -translate-x-1/2 pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <div className="card p-2">
                {resources.map(([l, h]) => (<Link key={h} href={h} className="block rounded-xl px-3 py-2 text-[15px] text-ink-2 hover:bg-moon hover:text-ink">{l}</Link>))}
                <p className="px-3 pb-1 pt-3 text-xs font-semibold uppercase tracking-wider text-muted">Blog topics</p>
                {blogTopics.map(([l, h]) => (<Link key={h} href={h} className="block rounded-xl px-3 py-1.5 text-sm text-ink-2 hover:bg-moon">{l}</Link>))}
              </div>
            </div>
          </div>
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          {loggedIn ? <Link href="/app" className="btn btn-dark !py-2.5">Open app</Link> : (<>
            <Link href="/login" className={link}>Sign in</Link>
            <Link href="/signup" className="btn btn-dark !py-2.5">Get started</Link>
          </>)}
        </div>
        <button className="rounded-full p-2 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-cream lg:hidden" role="dialog" aria-modal="true">
          <div className="flex h-[76px] items-center justify-between px-5"><Logo /><button onClick={() => setOpen(false)} aria-label="Close menu" className="rounded-full p-2"><X /></button></div>
          <div className="space-y-1 px-5 pb-10 text-xl" onClick={() => setOpen(false)}>
            <Link className="block py-3 font-display text-3xl" href="/product">Product</Link>
            <Link className="block py-3 font-display text-3xl" href="/hire">Hire EasyAgent for</Link>
            <div className="grid grid-cols-2 gap-1 pb-2 text-base text-ink-2">{NAV_ROLES.slice(0, 8).map((r) => <Link key={r.href} href={r.href} className="py-1.5">{r.label}</Link>)}</div>
            <Link className="block py-3 font-display text-3xl" href="/pricing">Pricing</Link>
            <Link className="block py-3 font-display text-3xl" href="/enterprise">Enterprise</Link>
            <p className="pt-3 text-xs font-semibold uppercase tracking-wider text-muted">Resources</p>
            <div className="grid grid-cols-2 gap-1 text-base text-ink-2">{resources.map(([l, h]) => <Link key={h} href={h} className="py-1.5">{l}</Link>)}</div>
            <div className="flex flex-col gap-3 pt-8">
              {loggedIn ? <Link href="/app" className="btn btn-dark">Open app</Link> : (<><Link href="/signup" className="btn btn-dark">Get started</Link><Link href="/login" className="btn btn-ghost">Sign in</Link></>)}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
