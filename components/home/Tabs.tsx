"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sunrise, UserPlus, FileText, BarChart3, type LucideIcon } from "lucide-react";
import { ROLES } from "@/lib/content";

const brief: { icon: LucideIcon; title: string; text: string; points: string[]; tag: string }[] = [
  { icon: Sunrise, title: "Your daily brief", text: "Every morning I send what changed across your clients overnight, what's on today and the few things that need you.", tag: "Every weekday, 7:00 AM", points: ["Your inbox, read and ranked", "Today's calendar, prepped", "Open loops that need an answer"] },
  { icon: UserPlus, title: "Your new leads", text: "Every new lead gets a reply in minutes, with a call offered on your calendar. You see the whole thread.", tag: "Within 5 minutes, 24/7", points: ["Replies in your voice", "Qualifies with your questions", "Logs everything in your CRM"] },
  { icon: FileText, title: "Your proposals and invoices", text: "I draft proposals from your notes and chase overdue invoices politely, until they're paid.", tag: "Every Monday, 9:00 AM", points: ["Reminders sent on your OK", "Escalates after two nudges", "Marks paid when it lands"] },
  { icon: BarChart3, title: "Your client reports", text: "Every Friday I pull the numbers, write the story behind them and queue a report for each client.", tag: "Every Friday, 7:00 AM", points: ["Numbers pulled from your tools", "Written in each client's format", "Held for approval before sending"] },
];

export function WorkTabs() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => { if (paused) return; const t = setInterval(() => setI((v) => (v + 1) % brief.length), 6000); return () => clearInterval(t); }, [paused]);
  const cur = brief[i]; const Icon = cur.icon;
  return (
    <div className="grid items-stretch gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div>
        <h2 className="h-lg">I handle the work that never stops.</h2>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">Client updates, new leads, overdue invoices. Done every day, without you asking.</p>
        <div className="mt-10 border-t border-ink/10">
          {brief.map((b, n) => (
            <button key={b.title} onClick={() => setI(n)} className="block w-full border-b border-ink/10 py-5 text-left" aria-pressed={n === i}>
              <span className={`font-display text-2xl transition ${n === i ? "text-ink" : "text-ink/40"}`}>{b.title}</span>
              {n === i && (<>
                <span className="mt-2 block max-w-md text-[16px] leading-relaxed text-muted">{b.text}</span>
                <span className="mt-4 block h-[3px] w-full rounded bg-ink/10"><span key={i} className="block h-full rounded bg-gold-1" style={{ animation: paused ? "none" : "bar 6s linear both", width: paused ? "40%" : undefined }} /></span>
              </>)}
            </button>
          ))}
        </div>
      </div>
      <div className="grad-peach relative min-h-[420px] overflow-hidden rounded-[2rem] p-6 sm:p-10">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/60 px-4 py-2 text-sm font-semibold text-[#5a3407]">{cur.tag}</span>
        <div key={i} className="reveal mx-auto mt-8 max-w-md rounded-3xl bg-white p-7 shadow-card">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-moon"><Icon size={26} /></span>
          <h3 className="mt-5 text-3xl">{cur.title}</h3>
          <ul className="mt-5 space-y-3 text-[16px] text-ink-2">{cur.points.map((p) => <li key={p} className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-gold-1" />{p}</li>)}</ul>
        </div>
      </div>
      <style>{`@keyframes bar{from{width:0}to{width:100%}}`}</style>
    </div>
  );
}

export function RolesExplorer() {
  const list = ROLES.slice(0, 7);
  const [i, setI] = useState(0);
  const r = list[i];
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
      <div className="border-t border-ink/10">
        {list.map((x, n) => (
          <button key={x.slug} onMouseEnter={() => setI(n)} onFocus={() => setI(n)} onClick={() => setI(n)}
            className={`flex w-full items-center justify-between border-b py-4 text-left font-display text-3xl transition sm:text-[2rem] ${n === i ? "border-gold-1 text-ink" : "border-ink/10 text-ink/40 hover:text-ink/70"}`}>
            {x.title}{n === i && <ArrowRight size={22} />}
          </button>
        ))}
        <Link href="/hire" className="flex w-full items-center justify-between border-b border-ink/10 py-4 font-display text-3xl text-gold-2 sm:text-[2rem]">See more roles <ArrowRight size={22} /></Link>
      </div>
      <div className="card p-7 sm:p-10">
        <p className="eyebrow">Job description</p>
        <h3 className="mt-3 text-4xl sm:text-5xl">{r.title}</h3>
        <p className="mt-3 text-sm text-muted">Hours: 24/7 · Start date: today · Reports to: you</p>
        <p className="mt-6 border-b border-ink/10 pb-8 text-xl text-ink-2">{r.summary}</p>
        <dl className="mt-8 grid gap-8 sm:grid-cols-[140px_1fr]">
          <dt className="eyebrow pt-1">Responsibilities</dt>
          <dd><ul className="list-disc space-y-2 pl-5 text-[16px] text-ink-2">{r.responsibilities.map((x) => <li key={x}>{x}</li>)}</ul></dd>
          <dt className="eyebrow pt-1">First job</dt>
          <dd className="font-display text-xl italic leading-snug text-ink-2 sm:text-2xl">{r.firstJob}</dd>
          <dt className="eyebrow pt-1">Works in</dt>
          <dd className="flex flex-wrap gap-2">{r.tools.map((t) => <span key={t} className="rounded-full bg-moon px-3 py-1 text-sm text-ink-2">{t}</span>)}</dd>
        </dl>
        <div className="mt-8"><Link href={`/hire/${r.slug}`} className="inline-flex items-center gap-1.5 font-semibold">See the full role <ArrowRight size={16} /></Link></div>
      </div>
    </div>
  );
}
