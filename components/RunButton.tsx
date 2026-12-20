"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function RunButton({ id }: { id: string }) {
  const [s, set] = useState<"idle" | "busy">("idle"); const [msg, setMsg] = useState(""); const router = useRouter();
  async function run() {
    set("busy"); setMsg("");
    const r = await fetch("/api/routines/run", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ routineId: id }) });
    const j = await r.json(); set("idle");
    setMsg(r.ok ? `Done. ${j.approval ? "Draft sent to Approvals." : "Result saved."} (${j.credits} credits)` : j.error || "Failed");
    if (r.ok) router.refresh();
  }
  return (<div className="text-right"><button onClick={run} disabled={s === "busy"} className="btn btn-dark !px-4 !py-2 text-sm">{s === "busy" ? "Running…" : "Run now"}</button>{msg && <p role="status" className="mt-1 text-xs text-muted">{msg}</p>}</div>);
}
