"use client";
import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string; credits?: number };
export default function ChatClient({ agents, initial, conversationId, agentId, preset }: { agents: { id: string; name: string }[]; initial: Msg[]; conversationId?: string; agentId?: string; preset?: string }) {
  const [msgs, setMsgs] = useState<Msg[]>(initial); const [input, setInput] = useState(preset || "");
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [conv, setConv] = useState(conversationId); const [agent, setAgent] = useState(agentId || "");
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, busy]);
  async function send(e: React.FormEvent) {
    e.preventDefault(); const message = input.trim(); if (!message || busy) return;
    setMsgs((m) => [...m, { role: "user", content: message }]); setInput(""); setBusy(true); setErr("");
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ message, conversationId: conv, agentId: agent || undefined }) });
      const j = await r.json(); if (!r.ok) throw new Error(j.error || "Request failed");
      setConv(j.conversationId); setMsgs((m) => [...m, { role: "assistant", content: j.reply, credits: j.credits }]);
      if (!conv) window.history.replaceState(null, "", `/app/chat?c=${j.conversationId}`);
    } catch (x) { setErr(x instanceof Error ? x.message : "Failed"); setMsgs((m) => m.slice(0, -1)); setInput(message); } finally { setBusy(false); }
  }
  return (
    <div className="card flex h-[calc(100vh-11rem)] min-h-[420px] flex-col overflow-hidden">
      {!conv && agents.length > 0 && <div className="border-b border-ink/10 p-3"><label className="text-sm text-muted">Agent </label><select value={agent} onChange={(e) => setAgent(e.target.value)} className="ml-2 rounded-lg border border-ink/15 bg-white px-3 py-1.5 text-sm"><option value="">EasyAgent (general)</option>{agents.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select></div>}
      <div className="flex-1 space-y-4 overflow-y-auto p-5" aria-live="polite">
        {msgs.length === 0 && <p className="m-auto max-w-sm pt-16 text-center text-muted">Describe a job in plain English. For example: “Draft a polite reminder for an invoice that’s 14 days late.”</p>}
        {msgs.map((m, i) => (<div key={i} className={`flex ${m.role === "user" ? "justify-end" : ""}`}><div className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-[15px] leading-relaxed ${m.role === "user" ? "bg-ink text-white" : "bg-moon"}`}>{m.content}{m.credits ? <span className="mt-2 block text-xs text-muted">{m.credits} credits</span> : null}</div></div>))}
        {busy && <div className="text-sm text-muted">EasyAgent is working…</div>}
        <div ref={end} />
      </div>
      {err && <p role="alert" className="border-t border-red-100 bg-red-50 px-5 py-2 text-sm text-red-700">{err}</p>}
      <form onSubmit={send} className="flex gap-2 border-t border-ink/10 p-3">
        <textarea value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); e.currentTarget.form?.requestSubmit(); } }} rows={2} maxLength={4000} placeholder="Message EasyAgent…" className="input resize-none" />
        <button className="btn btn-dark !px-5" disabled={busy || !input.trim()} aria-label="Send"><Send size={18} /></button>
      </form>
    </div>
  );
}
