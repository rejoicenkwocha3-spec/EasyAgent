import Link from "next/link";
import { requireUser } from "@/lib/supabase/server";
import { getSub, remaining } from "@/lib/credits";
import { ROLES } from "@/lib/content";
import { Bot, MessageSquare, Repeat, CheckCheck } from "lucide-react";

export default async function Dashboard() {
  const { sb, user } = await requireUser();
  const since = new Date(Date.now() - 13 * 86400_000); since.setHours(0, 0, 0, 0);
  const [sub, usage, runs, pend, agents, profile] = await Promise.all([
    getSub(user!.id, sb),
    sb.from("usage_events").select("credits,created_at").gte("created_at", since.toISOString()),
    sb.from("runs").select("id,title,summary,credits,created_at").order("created_at", { ascending: false }).limit(5),
    sb.from("approvals").select("id", { count: "exact", head: true }).eq("status", "pending"),
    sb.from("agents").select("id", { count: "exact", head: true }),
    sb.from("profiles").select("full_name").eq("id", user!.id).maybeSingle(),
  ]);
  const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(since.getTime() + i * 86400_000); return { key: d.toISOString().slice(0, 10), label: d.toLocaleDateString("en", { weekday: "short" }), n: 0 }; });
  (usage.data || []).forEach((u) => { const k = new Date(u.created_at).toISOString().slice(0, 10); const d = days.find((x) => x.key === k); if (d) d.n += u.credits; });
  const max = Math.max(1, ...days.map((d) => d.n));
  const left = remaining(sub); const total = sub?.credits_total ?? 0;
  const first = (profile.data?.full_name || user!.email || "").split(/[ @]/)[0];
  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-5xl">Hi {first}.</h1><p className="mt-2 text-muted">Here's what your agents have been up to.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[["Credits left", left.toLocaleString(), `of ${total.toLocaleString()} this cycle`, "/app/billing"], ["Awaiting approval", String(pend.count ?? 0), "drafts need your OK", "/app/approvals"], ["Agents", String(agents.count ?? 0), "on your team", "/app/agents"], ["Plan", (sub?.plan ?? "free").toUpperCase(), sub ? `renews/ends ${new Date(sub.period_end).toLocaleDateString()}` : "", "/app/billing"]].map(([t, v, s, h]) => (
          <Link href={h} key={t} className="card p-6 transition hover:-translate-y-0.5"><p className="text-sm text-muted">{t}</p><p className="mt-2 font-display text-5xl">{v}</p><p className="mt-1 text-sm text-muted">{s}</p></Link>))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[3fr_2fr]">
        <section className="card p-6"><h2 className="text-2xl">Credits used, last 14 days</h2>
          <div className="mt-6 flex h-40 items-end gap-1.5" role="img" aria-label="Credits used per day">{days.map((d) => (<div key={d.key} className="flex flex-1 flex-col items-center gap-1"><div className="w-full rounded-t bg-gold-1" style={{ height: `${Math.max(3, (d.n / max) * 100)}%`, opacity: d.n ? 1 : 0.25 }} title={`${d.n} credits`} /><span className="text-[10px] text-muted">{d.label[0]}</span></div>))}</div></section>
        <section className="card p-6"><h2 className="text-2xl">Quick start</h2><div className="mt-4 space-y-2">
          <Link href="/app/chat" className="flex items-center gap-3 rounded-xl bg-moon p-3"><MessageSquare size={18} />Chat with EasyAgent</Link>
          <Link href="/app/agents" className="flex items-center gap-3 rounded-xl bg-moon p-3"><Bot size={18} />Hire an agent from a template</Link>
          <Link href="/app/routines" className="flex items-center gap-3 rounded-xl bg-moon p-3"><Repeat size={18} />Create a routine</Link>
          <Link href="/app/approvals" className="flex items-center gap-3 rounded-xl bg-moon p-3"><CheckCheck size={18} />Review approvals</Link></div></section>
      </div>
      <section className="card mt-6 p-6"><h2 className="text-2xl">Recent work</h2>
        {(runs.data || []).length === 0 ? <p className="mt-3 text-muted">No routine runs yet. Create a routine and run it to see results here.</p> :
          <ul className="mt-3 divide-y divide-ink/10">{runs.data!.map((r) => <li key={r.id} className="py-3"><p className="font-semibold">{r.title}</p><p className="text-sm text-muted">{r.summary} · {r.credits} credits</p></li>)}</ul>}</section>
      {(agents.count ?? 0) === 0 && <p className="mt-6 text-sm text-muted">Tip: start from one of {ROLES.length} role templates on the Agents page.</p>}
    </div>
  );
}
