import type { Metadata } from "next";
import { Cta, FinalCta, Heading, Ticks } from "@/components/ui";
import { INTEGRATIONS } from "@/lib/content";
import { Building2, ClipboardCheck, Library, Users, EyeOff, Brain, History, Lock, KeyRound, Cpu } from "lucide-react";
export const metadata: Metadata = { title: "Enterprise" };

const feats = [
  [Building2, "Centralized management", "One settings page for the whole workspace: sources, guardrails, roles, seats, memory and integrations."],
  [ClipboardCheck, "Approvals built in", "EasyAgent prepares work on its own, then waits for a named approver before anything external."],
  [Library, "Team sources you control", "Admins choose the channels and folders EasyAgent draws on. It never reaches beyond them."],
  [Users, "Roles and seats", "Decide who can approve external actions: an account lead, an admin, or a manager."],
  [EyeOff, "Privacy by design", "Personal context never enters shared spaces. Data is isolated per workspace."],
  [Brain, "Team memory", "The facts your team wants remembered, and which source wins when two disagree."],
  [History, "Audit visibility", "Every action is logged so you can see what happened, when and why."],
  [Lock, "Data protection", "Encrypted in transit. Never sold, never shared, never used to train AI models."],
  [KeyRound, "SSO & SCIM", "Roadmap: access through your identity provider with automatic provisioning."],
  [Cpu, "Models without lock-in", "Use the right model for each job, with control over which are enabled."],
] as const;

export default function Enterprise() {
  return (<>
    <section className="container-x pb-16 pt-16 text-center sm:pt-24">
      <p className="eyebrow mb-4">EasyAgent for teams</p>
      <h1 className="h-xl mx-auto max-w-4xl">One AI for the whole team.</h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">Your newest teammate takes on work for everyone, with the controls IT expects.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3"><Cta href="/contact-sales" className="btn-dark">Talk to sales</Cta><Cta href="/signup" className="btn-ghost">Get started</Cta></div>
    </section>
    <section className="container-x pb-20"><div className="grid gap-5 md:grid-cols-2">
      <div className="grad-sand rounded-3xl p-9"><p className="eyebrow">Personal</p><h2 className="mt-3 text-4xl">An executive assistant</h2><p className="mt-3 text-ink-2">Works privately, drawing only on one person's own context.</p><div className="mt-6"><Ticks items={["Daily brief every morning", "Meeting prep and follow-ups", "Nudges on open loops"]} /></div></div>
      <div className="grad-gold rounded-3xl p-9 text-[#2a1b05]"><p className="eyebrow !text-[#6b4807]">Shared</p><h2 className="mt-3 text-4xl">An AI employee for the team</h2><p className="mt-3">Works on approved team sources, so what one person figures out, the whole team keeps.</p><div className="mt-6"><Ticks items={["Answers using shared sources", "Builds reports and recurring updates", "Reuses skills teammates taught it"]} /></div></div>
    </div></section>
    <section className="section bg-moon/60"><div className="container-x">
      <Heading eyebrow="Compounding value" title="Useful from day one. More capable every day." sub="EasyAgent builds on your company's knowledge and learns as work happens, so your whole team benefits." />
      <div className="grid gap-5 md:grid-cols-3">{[["Find what your team already knows", "Search past work, with links back to every source."], ["Keep context when people move on", "Shared knowledge stays available when roles change."], ["Teach it once. Everyone uses it.", "One lesson helps the whole team."]].map(([t, d]) => <div key={t} className="card p-7"><h3 className="text-3xl leading-tight">{t}</h3><p className="mt-3 text-muted">{d}</p></div>)}</div>
    </div></section>
    <section className="section"><div className="container-x">
      <Heading eyebrow="Integrations" title="It works in the stack you already run." />
      <div className="flex flex-wrap gap-3">{INTEGRATIONS.slice(0, 20).map((n) => <span key={n} className="rounded-full border border-ink/10 bg-white px-5 py-3 text-[15px] font-medium">{n}</span>)}</div>
    </div></section>
    <section className="bg-night py-20 text-white sm:py-28"><div className="container-x">
      <p className="eyebrow mb-4 !text-gold-1">Enterprise features</p>
      <h2 className="h-lg max-w-3xl">Governed like an employee, audited like a system.</h2>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{feats.map(([Icon, t, d]) => <div key={t} className="rounded-3xl border border-white/10 bg-white/[.04] p-7"><Icon className="text-gold-1" /><h3 className="mt-5 font-sans text-xl font-semibold">{t}</h3><p className="mt-2 text-white/70">{d}</p></div>)}</div>
    </div></section>
    <section className="section"><div className="container-x">
      <Heading eyebrow="Security by design" title="Ready for your review." sub="Send us your security questionnaire and we'll respond in writing. We don't claim certifications we haven't completed." />
      <Cta href="/security" className="btn-dark">Read our security overview</Cta>
    </div></section>
    <FinalCta title="Your next hire is an @mention away." sub="Bring the work your team never gets to. We'll walk through how EasyAgent takes it on, and how IT stays in control." />
  </>);
}
