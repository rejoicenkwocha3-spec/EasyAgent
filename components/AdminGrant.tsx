"use client";
import { useState } from "react";
export default function AdminGrant() {
  const [msg, setMsg] = useState("");
  async function go(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); const f = Object.fromEntries(new FormData(e.currentTarget)); const r = await fetch("/api/admin/grant", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(f) }); const j = await r.json(); setMsg(r.ok ? "Plan granted." : j.error); }
  return (<form onSubmit={go} className="card mt-8 flex flex-wrap items-end gap-3 p-6"><div className="flex-1"><label className="label">User email</label><input name="email" type="email" required className="input" /></div><div><label className="label">Plan</label><select name="plan" className="input"><option value="starter">Starter</option><option value="growth">Growth</option><option value="pro">Pro</option></select></div><button className="btn btn-dark">Grant plan</button>{msg && <p className="w-full text-sm">{msg}</p>}<p className="w-full text-xs text-muted">Use after verifying payment in the Stripe dashboard.</p></form>);
}
