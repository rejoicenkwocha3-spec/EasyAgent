import { notFound } from "next/navigation";
import { requireUser, supabaseAdmin } from "@/lib/supabase/server";
import { isAdminEmail } from "@/lib/credits";
import AdminGrant from "@/components/AdminGrant";
export default async function Admin() {
  const { user } = await requireUser(); if (!isAdminEmail(user?.email)) notFound();
  const { data } = await supabaseAdmin().from("contact_messages").select("kind,name,email,company,message,created_at").order("created_at", { ascending: false }).limit(25);
  return (<div className="mx-auto max-w-4xl"><h1 className="text-5xl">Admin</h1><AdminGrant />
    <h2 className="mt-10 text-3xl">Inbound messages</h2><ul className="mt-4 space-y-3">{(data || []).map((m, i) => <li key={i} className="card p-4 text-sm"><b>{m.kind}</b> · {m.name} · {m.email}{m.company ? ` · ${m.company}` : ""}<p className="mt-1 text-muted">{m.message}</p></li>)}</ul></div>);
}
