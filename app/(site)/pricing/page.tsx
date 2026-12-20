import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PLANS, FREE_CREDITS } from "@/lib/site";
import { FEATURE_LIST, PRICING_FAQ } from "@/lib/content";
import { Cta, FaqList, FinalCta } from "@/components/ui";
export const metadata: Metadata = { title: "Pricing" };

const usage = [["Everyday asks", "2-250 credits", "Answers, summaries, lookups, drafting a reply."], ["Deep work", "250-1,000 credits", "Research a competitor and write the report, triage a support queue."], ["Big builds", "1,000-2,500 credits", "Multi-step weekly workflows and long reports."]];

export default function Pricing() {
  return (<>
    <section className="container-x pb-12 pt-16 sm:pt-24">
      <p className="eyebrow mb-4">Pricing</p>
      <h1 className="h-xl max-w-4xl">My rates.</h1>
      <p className="mt-6 max-w-2xl text-lg text-muted">Start with {FREE_CREDITS} free credits. Then pick a plan with the monthly credits you need.</p>
    </section>
    <section className="container-x grid gap-5 pb-20 md:grid-cols-2 xl:grid-cols-5">
      <div className="card flex flex-col p-7"><h2 className="text-3xl">Free</h2><p className="mt-1 text-sm text-muted">Give me real work before you pay.</p><p className="mt-6 font-display text-6xl">$0</p><p className="my-4 rounded-xl bg-moon px-4 py-3 text-sm"><b>{FREE_CREDITS} credits</b> free for 7 days</p><Cta className="btn-dark w-full">Get started</Cta>
        <ul className="mt-6 space-y-3 text-[15px]">{["Everything you need to get started", "Setup in 2 minutes", "Free credits last 7 days"].map((x) => <li key={x} className="flex gap-2"><Check size={18} className="text-emerald-600" />{x}</li>)}</ul></div>
      {PLANS.map((p) => (
        <div key={p.id} className={`flex flex-col rounded-3xl border p-7 shadow-card ${p.id === "growth" ? "border-gold-1 bg-gradient-to-b from-[#FFFBEF] to-[#FCEFCF]" : "border-ink/10 bg-white"}`}>
          <h2 className="text-3xl">{p.name}</h2><p className="mt-1 text-sm text-muted">{p.blurb}</p>
          <p className="mt-6 font-display text-6xl">${p.price}<span className="font-sans text-base text-muted"> /mo</span></p>
          <p className="my-4 rounded-xl bg-white/80 px-4 py-3 text-sm"><b>{p.credits.toLocaleString()} credits</b> / month</p>
          <Cta href={`/signup?plan=${p.id}`} className="btn-dark w-full">Get started</Cta>
          <ul className="mt-6 space-y-3 text-[15px]">{[`${p.credits.toLocaleString()} credits every month`, "Unlimited agents and routines", "Approvals built in", "Choose your model for each task"].map((x) => <li key={x} className="flex gap-2"><Check size={18} className="shrink-0 text-emerald-600" />{x}</li>)}</ul>
        </div>
      ))}
      <div className="card flex flex-col p-7"><h2 className="text-3xl">Enterprise</h2><p className="mt-1 text-sm text-muted">Security, compliance, and control.</p><p className="mt-6 font-display text-6xl">Custom</p><p className="my-4 rounded-xl bg-moon px-4 py-3 text-sm">Custom credits and billing</p><Cta href="/contact-sales" className="btn-gold w-full">Book a demo</Cta>
        <ul className="mt-6 space-y-3 text-[15px]">{["Everything in Pro", "SSO & SCIM", "Audit logs", "Dedicated support", "Onboarding & enablement"].map((x) => <li key={x} className="flex gap-2"><Check size={18} className="shrink-0 text-emerald-600" />{x}</li>)}</ul></div>
    </section>
    <section className="section bg-moon/60"><div className="container-x">
      <h2 className="h-lg max-w-3xl">Everything included, right out of the box.</h2>
      <div className="mt-10 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">{FEATURE_LIST.map((f) => <p key={f} className="flex gap-3 border-b border-ink/10 pb-4 text-[16px]"><Check className="shrink-0 text-emerald-600" size={20} />{f}</p>)}</div>
    </div></section>
    <section className="section"><div className="container-x">
      <p className="eyebrow mb-3">How usage works</p><h2 className="h-lg">What's a credit?</h2><p className="mt-4 max-w-2xl text-lg text-muted">Credits measure the work EasyAgent does. You only use them when it's working.</p>
      <div className="mt-10 grid gap-5 md:grid-cols-3">{usage.map(([t, c, d]) => <div key={t} className="grad-sand rounded-3xl p-7"><h3 className="text-3xl">{t}</h3><p className="mt-1 text-sm font-semibold text-gold-2">{c}</p><p className="mt-4 text-ink-2">{d}</p></div>)}</div>
      <div className="mt-5 grid gap-5 md:grid-cols-3">{[["Model agnostic", "Pick your model of choice for each task."], ["One pool", "Every job draws from the same monthly credits."], ["No surprise bills", "If credits run low, EasyAgent pauses and tells you."]].map(([t, d]) => <div key={t} className="card p-7"><h3 className="font-sans text-xl font-semibold">{t}</h3><p className="mt-2 text-muted">{d}</p></div>)}</div>
    </div></section>
    <section className="section"><div className="container-x max-w-4xl"><h2 className="h-lg mb-10">FAQ.</h2><FaqList items={PRICING_FAQ} /></div></section>
    <FinalCta title="Put EasyAgent to work in two minutes." sub={`Start with ${FREE_CREDITS} free credits.`} />
  </>);
}
