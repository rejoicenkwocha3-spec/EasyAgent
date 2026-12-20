import { requireUser } from "@/lib/supabase/server";
import { createRoutine, deleteRoutine, toggleRoutine } from "@/lib/actions";
import RunButton from "@/components/RunButton";
export const metadata = { title: "Routines" };
export default async function Routines() {
  const { sb } = await requireUser();
  const [{ data: rs }, { data: agents }] = await Promise.all([sb.from("routines").select("*").order("created_at", { ascending: false }), sb.from("agents").select("id,name")]);
  return (
    <div className="mx-auto max-w-6xl"><h1 className="text-5xl">Routines</h1><p className="mt-2 max-w-2xl text-muted">Recurring work. Run one on demand, or set a schedule. Scheduled runs are triggered by the server cron job described in the deployment guide.</p>
      <div className="mt-8 grid gap-6 lg:grid-cols-[2fr_3fr]">
        <form action={createRoutine} className="card h-fit space-y-4 p-6"><h2 className="text-2xl">New routine</h2>
          <div><label className="label" htmlFor="name">Name</label><input id="name" name="name" required className="input" placeholder="Weekly client update" /></div>
          <div><label className="label" htmlFor="prompt">What should it do?</label><textarea id="prompt" name="prompt" required rows={4} className="input" placeholder="Draft a progress update email for my top client." /></div>
          <div className="grid grid-cols-2 gap-3"><div><label className="label" htmlFor="agent">Agent</label><select id="agent" name="agent" className="input"><option value="">General</option>{(agents || []).map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select></div>
            <div><label className="label" htmlFor="schedule">Schedule</label><select id="schedule" name="schedule" className="input"><option value="manual">Manual</option><option value="daily">Daily</option><option value="weekly">Weekly</option><option value="monthly">Monthly</option></select></div></div>
          <button className="btn btn-dark w-full">Create routine</button></form>
        <div className="space-y-4">{(rs || []).length === 0 && <p className="card p-6 text-muted">No routines yet.</p>}
          {(rs || []).map((r) => (<div key={r.id} className="card p-6"><div className="flex items-start justify-between gap-4"><div><h3 className="font-sans text-xl font-semibold">{r.name}</h3><p className="mt-1 text-sm text-muted">{r.schedule} · {r.enabled ? "enabled" : "paused"}{r.last_run_at ? ` · last run ${new Date(r.last_run_at).toLocaleString()}` : ""}</p></div><RunButton id={r.id} /></div>
            <p className="mt-3 line-clamp-3 text-sm text-ink-2">{r.prompt}</p>
            <div className="mt-4 flex gap-4 text-sm"><form action={toggleRoutine}><input type="hidden" name="id" value={r.id} /><input type="hidden" name="on" value={String(r.enabled)} /><button className="font-semibold underline">{r.enabled ? "Pause" : "Resume"}</button></form><form action={deleteRoutine}><input type="hidden" name="id" value={r.id} /><button className="text-red-600">Delete</button></form></div></div>))}</div></div></div>
  );
}
