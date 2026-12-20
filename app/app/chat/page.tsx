import Link from "next/link";
import { requireUser } from "@/lib/supabase/server";
import ChatClient from "@/components/ChatClient";
export const metadata = { title: "Chat" };
export default async function Chat({ searchParams }: { searchParams: Promise<{ c?: string; job?: string }> }) {
  const { c, job } = await searchParams; const { sb } = await requireUser();
  const [{ data: agents }, { data: convs }, msgs] = await Promise.all([
    sb.from("agents").select("id,name").order("created_at"),
    sb.from("conversations").select("id,title").order("created_at", { ascending: false }).limit(15),
    c ? sb.from("messages").select("role,content,credits").eq("conversation_id", c).order("created_at") : Promise.resolve({ data: [] }),
  ]);
  const cur = c ? await sb.from("conversations").select("agent_id").eq("id", c).maybeSingle() : null;
  return (
    <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[240px_1fr]">
      <aside><h1 className="text-4xl">Chat</h1><Link href="/app/chat" className="btn btn-dark mt-4 w-full !py-2.5">New chat</Link>
        <ul className="mt-4 space-y-1">{(convs || []).map((x) => <li key={x.id}><Link href={`/app/chat?c=${x.id}`} className={`block truncate rounded-lg px-3 py-2 text-sm ${x.id === c ? "bg-moon font-semibold" : "text-ink-2 hover:bg-moon"}`}>{x.title}</Link></li>)}</ul></aside>
      <ChatClient key={c || "new"} agents={agents || []} initial={(msgs.data as never[]) || []} conversationId={c} agentId={cur?.data?.agent_id ?? undefined} preset={job} />
    </div>
  );
}
