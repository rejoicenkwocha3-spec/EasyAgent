import { requireUser } from "@/lib/supabase/server";
import { requestIntegration } from "@/lib/actions";
import { INTEGRATIONS } from "@/lib/content";
export const metadata = { title: "Integrations" };
export default async function Integrations() {
  const { sb } = await requireUser(); const { data } = await sb.from("integration_requests").select("provider"); const have = new Set((data || []).map((d) => d.provider));
  return (<div className="mx-auto max-w-5xl"><h1 className="text-5xl">Integrations</h1><p className="mt-2 max-w-2xl text-muted">Live connections are rolling out. Request the tools you need and we'll prioritise them and email you when they're ready. Until then, agents work from what you type or paste in.</p>
    <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{INTEGRATIONS.map((n) => (<form key={n} action={requestIntegration} className="card flex items-center justify-between p-4"><span className="font-medium">{n}</span><input type="hidden" name="provider" value={n} />{have.has(n) ? <span className="text-sm text-emerald-700">Requested ✓</span> : <button className="btn btn-ghost !px-4 !py-1.5 text-sm">Request access</button>}</form>))}</div></div>);
}
