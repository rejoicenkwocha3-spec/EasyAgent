"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import Logo from "./Logo";

type Mode = "login" | "signup" | "forgot" | "reset";
const copy = {
  login: { h: "Welcome back.", b: "Sign in" }, signup: { h: "Hire your first agent.", b: "Create account" },
  forgot: { h: "Reset your password.", b: "Send reset link" }, reset: { h: "Choose a new password.", b: "Update password" },
};

function Form({ mode }: { mode: Mode }) {
  const sb = supabaseBrowser(); const router = useRouter(); const q = useSearchParams();
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [msg, setMsg] = useState("");
  const next = q.get("next") || "/app";
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr(""); setMsg("");
    const f = new FormData(e.currentTarget); const email = String(f.get("email") || ""); const password = String(f.get("password") || "");
    const origin = window.location.origin;
    try {
      if (mode === "login") {
        const { error } = await sb.auth.signInWithPassword({ email, password }); if (error) throw error;
        router.replace(next); router.refresh();
      } else if (mode === "signup") {
        const job = q.get("job"); const plan = q.get("plan");
        const dest = plan ? `/app/billing?plan=${encodeURIComponent(plan)}` : job ? `/app/chat?job=${encodeURIComponent(job)}` : "/app";
        const { data, error } = await sb.auth.signUp({ email, password, options: { data: { full_name: String(f.get("name") || "") }, emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(dest)}` } });
        if (error) throw error;
        if (data.session) { router.replace(dest); router.refresh(); } else setMsg("Check your email to confirm your account, then sign in.");
      } else if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` }); if (error) throw error;
        setMsg("If that email has an account, a reset link is on its way.");
      } else {
        const { error } = await sb.auth.updateUser({ password }); if (error) throw error;
        router.replace("/app"); router.refresh();
      }
    } catch (x) { setErr(x instanceof Error ? x.message : "Something went wrong"); } finally { setBusy(false); }
  }
  const c = copy[mode];
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Logo />
        <div className="m-auto w-full max-w-md py-12">
          <h1 className="text-5xl leading-tight">{c.h}</h1>
          {mode === "signup" && q.get("job") && <p className="mt-4 rounded-xl bg-moon p-4 text-sm text-ink-2">Your first job: “{q.get("job")}”</p>}
          <form onSubmit={submit} className="mt-8 space-y-4">
            {mode === "signup" && <div><label className="label" htmlFor="name">Full name</label><input id="name" name="name" required className="input" autoComplete="name" /></div>}
            {mode !== "reset" && <div><label className="label" htmlFor="email">Email</label><input id="email" name="email" type="email" required className="input" autoComplete="email" /></div>}
            {mode !== "forgot" && <div><label className="label" htmlFor="password">{mode === "reset" ? "New password" : "Password"}</label><input id="password" name="password" type="password" minLength={8} required className="input" autoComplete={mode === "login" ? "current-password" : "new-password"} /></div>}
            {err && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{err}</p>}
            {msg && <p role="status" className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800">{msg}</p>}
            <button disabled={busy} className="btn btn-dark w-full">{busy ? "Please wait…" : c.b}</button>
          </form>
          <div className="mt-6 space-y-2 text-sm text-muted">
            {mode === "login" && <><p><Link className="font-semibold text-ink" href="/forgot-password">Forgot password?</Link></p><p>New here? <Link className="font-semibold text-ink" href="/signup">Get started</Link></p></>}
            {mode === "signup" && <p>Already have an account? <Link className="font-semibold text-ink" href="/login">Sign in</Link></p>}
            {mode === "forgot" && <p><Link className="font-semibold text-ink" href="/login">Back to sign in</Link></p>}
          </div>
        </div>
      </div>
      <div className="grad-gold hidden items-center justify-center p-16 lg:flex">
        <div className="max-w-md text-[#2a1b05]"><h2 className="text-6xl leading-[1.02]">Get it done, without doing it yourself.</h2><p className="mt-6 text-lg">Free credits, no card required. Anything with outside impact waits for your OK.</p></div>
      </div>
    </div>
  );
}
export default function AuthForm({ mode }: { mode: Mode }) { return <Suspense><Form mode={mode} /></Suspense>; }
