"use client";
import { useState } from "react";
export default function ContactForm({ kind = "contact", cta = "Send message", showCompany = false }: { kind?: string; cta?: string; showCompany?: boolean }) {
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [err, setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("loading"); setErr("");
    const fd = Object.fromEntries(new FormData(e.currentTarget));
    const r = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...fd, kind }) });
    if (r.ok) setState("done"); else { setState("error"); setErr((await r.json().catch(() => ({}))).error || "Something went wrong."); }
  }
  if (state === "done") return <div className="card p-8 text-center"><p className="font-display text-3xl">Thank you.</p><p className="mt-2 text-muted">We have your message and will reply by email.</p></div>;
  return (
    <form onSubmit={submit} className="card space-y-4 p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="label" htmlFor="name">Name</label><input id="name" name="name" required className="input" /></div>
        <div><label className="label" htmlFor="email">Work email</label><input id="email" name="email" type="email" required className="input" /></div>
      </div>
      {showCompany && <div><label className="label" htmlFor="company">Company</label><input id="company" name="company" className="input" /></div>}
      <div><label className="label" htmlFor="message">How can we help?</label><textarea id="message" name="message" rows={5} required className="input" /></div>
      {state === "error" && <p role="alert" className="text-sm text-red-600">{err}</p>}
      <button className="btn btn-dark w-full" disabled={state === "loading"}>{state === "loading" ? "Sending…" : cta}</button>
    </form>
  );
}
