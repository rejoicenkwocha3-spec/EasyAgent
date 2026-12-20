import { requireUser } from "@/lib/supabase/server";
import { createAgent, deleteAgent, toggleApproval } from "@/lib/actions";
import { ROLES } from "@/lib/content";
export const metadata = { title: "Agents" };
export default async function Agents() {
  const { sb } = await requireUser(); const { data } = await sb.from("agents").select("*").order("created_at", { ascending: false });
  return (
    <div className="mx-auto max-w-6xl"><h1 className="text-5xl">Agents</h1><p className="mt-2 text-muted">Each agent is a job description. Start from a template or write your own.</p>
      <div className="mt-8 grid gap-6 lg:grid-cols-[2fr_3fr]">
        <form action={createAgent} className="card space-y-4 p-6 h-fit"><h2 className="text-2xl">Hire an agent</h2>
          <div><label className="label" htmlFor="role">Start from a template</label><select id="role" name="role" className="input"><option value="">Blank</option>{ROLES.map((r) => <option key={r.slug} value={r.slug}>{r.title}</option>)}</select></div>
          <div><label className="label" htmlFor="name">Name</label><input id="name" name="name" className="input" placeholder="Defaults to the template name" /></div>
          <div><label className="label" htmlFor="instructions">Instructions</label><textarea id="instructions" name="instructions" rows={5} className="input" placeholder="Leave empty to use the template's job description." /></div>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="approval" defaultChecked />Require my approval before anything external</label>
          <button className="btn btn-dark w-full">Hire agent</button></form>
        <div className="space-y-4">{(data || []).length === 0 && <p className="card p-6 text-muted">No agents yet. Hire your first from a template.</p>}
          {(data || []).map((a) => (<div key={a.id} className="card p-6"><div className="flex items-start justify-between gap-4"><div><h3 className="font-sans text-xl font-semibold">{a.name}</h3><p className="mt-1 line-clamp-3 whitespace-pre-line text-sm text-muted">{a.instructions}</p></div>
            <form action={deleteAgent}><input type="hidden" name="id" value={a.id} /><button className="text-sm text-red-600">Delete</button></form></div>
            <form action={toggleApproval} className="mt-4 flex items-center justify-between"><input type="hidden" name="id" value={a.id} /><input type="hidden" name="on" value={String(a.approval_required)} /><span className="text-sm">{a.approval_required ? "✓ Approval required" : "Runs without approval"}</span><button className="text-sm font-semibold underline">Change</button></form>
            <a href={`/app/chat`} className="mt-3 inline-block text-sm font-semibold">Chat with this agent →</a></div>))}</div></div></div>
  );
}
