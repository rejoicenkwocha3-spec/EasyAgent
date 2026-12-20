import { requireUser } from "@/lib/supabase/server";
import { decide } from "@/lib/actions";
export const metadata = { title: "Approvals" };
export default async function Approvals() {
  const { sb } = await requireUser(); const { data } = await sb.from("approvals").select("*").order("created_at", { ascending: false }).limit(50);
  const pending = (data || []).filter((a) => a.status === "pending"), done = (data || []).filter((a) => a.status !== "pending");
  return (
    <div className="mx-auto max-w-4xl"><h1 className="text-5xl">Approvals</h1><p className="mt-2 text-muted">Anything with outside impact waits here for your OK. Approving marks the draft ready: copy it into the tool where it should go, until integrations are connected.</p>
      <div className="mt-8 space-y-4">{pending.length === 0 && <p className="card p-6 text-muted">Nothing waiting. You're all caught up.</p>}
        {pending.map((a) => (<div key={a.id} className="card p-6"><h2 className="text-2xl">{a.title}</h2><pre className="mt-3 max-h-72 overflow-auto whitespace-pre-wrap rounded-xl bg-moon p-4 font-sans text-[15px]">{a.content}</pre>
          <form action={decide} className="mt-4 flex gap-3"><input type="hidden" name="id" value={a.id} /><button name="status" value="approved" className="btn btn-dark !py-2">Approve</button><button name="status" value="rejected" className="btn btn-ghost !py-2">Reject</button></form></div>))}</div>
      {done.length > 0 && <><h2 className="mt-12 text-3xl">History</h2><ul className="mt-4 divide-y divide-ink/10 card px-6">{done.map((a) => <li key={a.id} className="flex justify-between py-3 text-sm"><span>{a.title}</span><span className={a.status === "approved" ? "text-emerald-700" : "text-muted"}>{a.status}</span></li>)}</ul></>}
    </div>
  );
}
