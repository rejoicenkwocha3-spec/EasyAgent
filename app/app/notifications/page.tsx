import { requireUser } from "@/lib/supabase/server";
import { markAllRead } from "@/lib/actions";
export const metadata = { title: "Notifications" };
export default async function Notifications() {
  const { sb } = await requireUser(); const { data } = await sb.from("notifications").select("*").order("created_at", { ascending: false }).limit(50);
  return (<div className="mx-auto max-w-3xl"><div className="flex items-end justify-between"><h1 className="text-5xl">Notifications</h1><form action={markAllRead}><button className="text-sm font-semibold underline">Mark all read</button></form></div>
    <ul className="mt-8 space-y-3">{(data || []).length === 0 && <li className="card p-6 text-muted">No notifications.</li>}{(data || []).map((n) => <li key={n.id} className={`card p-5 ${n.read ? "opacity-70" : ""}`}><p className="font-semibold">{n.title}</p>{n.body && <p className="text-sm text-muted">{n.body}</p>}<p className="mt-1 text-xs text-muted">{new Date(n.created_at).toLocaleString()}</p></li>)}</ul></div>);
}
