import { requireUser } from "@/lib/supabase/server";
import { getSub, remaining } from "@/lib/credits";
import { PLANS } from "@/lib/site";
export const metadata = { title: "Billing" };
export default async function Billing({ searchParams }: { searchParams: Promise<{ plan?: string; paid?: string }> }) {
  const { plan: want } = await searchParams; const { sb, user } = await requireUser();
  const [sub, { data: usage }] = await Promise.all([getSub(user!.id, sb), sb.from("usage_events").select("kind,credits,created_at").order("created_at", { ascending: false }).limit(15)]);
  const left = remaining(sub); const qs = `client_reference_id=${encodeURIComponent(user!.id)}&prefilled_email=${encodeURIComponent(user!.email || "")}`;
  return (<div className="mx-auto max-w-5xl"><h1 className="text-5xl">Billing</h1>
    <div className="card mt-8 p-6"><p className="text-sm text-muted">Current plan</p><p className="font-display text-5xl capitalize">{sub?.plan ?? "free"}</p><p className="mt-2">{left.toLocaleString()} of {(sub?.credits_total ?? 0).toLocaleString()} credits left · {sub?.status}{sub ? ` · until ${new Date(sub.period_end).toLocaleDateString()}` : ""}</p>
      {left === 0 && <p className="mt-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">You're out of credits. Upgrade below to keep your agents working.</p>}</div>
    <h2 className="mt-10 text-3xl">Upgrade</h2><p className="mt-1 text-sm text-muted">Checkout is handled by Stripe. Your plan activates once Stripe confirms the payment to us, which usually takes a few seconds after checkout.</p>
    <div className="mt-5 grid gap-4 md:grid-cols-3">{PLANS.map((p) => (<div key={p.id} className={`card p-6 ${want === p.id ? "ring-2 ring-gold-1" : ""}`}><h3 className="text-3xl">{p.name}</h3><p className="mt-2 font-display text-5xl">${p.price}<span className="font-sans text-sm text-muted"> /mo</span></p><p className="mt-2 text-sm text-muted">{p.credits.toLocaleString()} credits / month</p>
      {sub?.plan === p.id ? <p className="mt-5 text-sm font-semibold text-emerald-700">Current plan</p> : <a href={`${p.link}${p.link.includes("?") ? "&" : "?"}${qs}`} className="btn btn-dark mt-5 w-full">Choose {p.name}</a>}</div>))}</div>
    <h2 className="mt-10 text-3xl">Recent usage</h2><ul className="card mt-4 divide-y divide-ink/10 px-6">{(usage || []).length === 0 && <li className="py-4 text-muted">No usage yet.</li>}{(usage || []).map((u, i) => <li key={i} className="flex justify-between py-3 text-sm"><span className="capitalize">{u.kind}</span><span>{u.credits} credits · {new Date(u.created_at).toLocaleString()}</span></li>)}</ul></div>);
}
