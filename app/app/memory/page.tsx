import { requireUser } from "@/lib/supabase/server";
import { addMemory, deleteMemory } from "@/lib/actions";
export const metadata = { title: "Memory" };
export default async function Memory() {
  const { sb } = await requireUser(); const { data } = await sb.from("memories").select("*").order("created_at", { ascending: false });
  return (<div className="mx-auto max-w-3xl"><h1 className="text-5xl">Memory</h1><p className="mt-2 text-muted">Rules and facts EasyAgent applies to every chat and routine. Plain text you can edit or delete.</p>
    <form action={addMemory} className="mt-8 flex gap-3"><input name="content" required maxLength={500} className="input" placeholder="Never email clients after 6 PM." /><button className="btn btn-dark">Save</button></form>
    <ul className="mt-6 space-y-3">{(data || []).length === 0 && <li className="card p-6 text-muted">Nothing remembered yet.</li>}{(data || []).map((m) => <li key={m.id} className="card flex items-center justify-between gap-4 p-4"><span>{m.content}</span><form action={deleteMemory}><input type="hidden" name="id" value={m.id} /><button className="text-sm text-red-600">Delete</button></form></li>)}</ul></div>);
}
