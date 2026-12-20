"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Bot, MessageSquare, Repeat, CheckCheck, Brain, Plug, Bell, CreditCard, Settings, LogOut, Menu, X, Shield } from "lucide-react";
import { useState } from "react";
import Logo from "./Logo";
import { signOut } from "@/lib/actions";

const nav = [
  ["/app", "Dashboard", LayoutDashboard], ["/app/chat", "Chat", MessageSquare], ["/app/agents", "Agents", Bot], ["/app/routines", "Routines", Repeat],
  ["/app/approvals", "Approvals", CheckCheck], ["/app/memory", "Memory", Brain], ["/app/integrations", "Integrations", Plug],
  ["/app/notifications", "Notifications", Bell], ["/app/billing", "Billing", CreditCard], ["/app/settings", "Settings", Settings],
] as const;

export default function AppShell({ children, remaining, total, plan, pending, unread, admin }: { children: React.ReactNode; remaining: number; total: number; plan: string; pending: number; unread: number; admin: boolean }) {
  const path = usePathname(); const [open, setOpen] = useState(false);
  const pct = total ? Math.min(100, Math.round((remaining / total) * 100)) : 0;
  const side = (
    <div className="flex h-full flex-col">
      <div className="px-5 py-5"><Logo /></div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3" aria-label="App">
        {nav.map(([href, label, Icon]) => {
          const active = href === "/app" ? path === "/app" : path.startsWith(href);
          const badge = href === "/app/approvals" ? pending : href === "/app/notifications" ? unread : 0;
          return (<Link key={href} href={href} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] transition ${active ? "bg-ink text-white" : "text-ink-2 hover:bg-moon"}`}>
            <Icon size={18} />{label}{badge > 0 && <span className="ml-auto rounded-full bg-gold-1 px-2 text-xs font-bold text-ink">{badge}</span>}</Link>);
        })}
        {admin && <Link href="/app/admin" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] text-ink-2 hover:bg-moon"><Shield size={18} />Admin</Link>}
      </nav>
      <div className="m-3 rounded-2xl bg-moon p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">{plan} plan</p>
        <p className="mt-1 text-sm"><b>{remaining.toLocaleString()}</b> / {total.toLocaleString()} credits</p>
        <div className="mt-2 h-2 rounded-full bg-ink/10"><div className="h-full rounded-full bg-gold-1" style={{ width: `${pct}%` }} /></div>
        <Link href="/app/billing" className="mt-3 block text-sm font-semibold">Upgrade →</Link>
      </div>
      <form action={signOut} className="px-3 pb-4"><button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] text-ink-2 hover:bg-moon"><LogOut size={18} />Sign out</button></form>
    </div>
  );
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="sticky top-0 hidden h-screen border-r border-ink/10 bg-white lg:block">{side}</aside>
      <div className="flex h-14 items-center justify-between border-b border-ink/10 bg-white px-4 lg:hidden"><Logo size={26} /><button onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button></div>
      {open && <div className="fixed inset-0 z-50 flex lg:hidden"><div className="w-72 bg-white shadow-card">{side}</div><button className="flex-1 bg-ink/40" onClick={() => setOpen(false)} aria-label="Close menu"><X className="m-4 text-white" /></button></div>}
      <main className="min-w-0 bg-cream px-4 py-8 sm:px-8 lg:px-12">{children}</main>
    </div>
  );
}
