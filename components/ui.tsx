import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { ReactNode } from "react";

export const Cta = ({ href = "/signup", children = "Get started", className = "btn-dark" }: { href?: string; children?: ReactNode; className?: string }) => (
  <Link href={href} className={`btn ${className}`}>{children}</Link>
);
export const Arrow = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link href={href} className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-ink hover:gap-2.5 transition-all">{children} <ArrowRight size={16} /></Link>
);
export const Ticks = ({ items, light = false }: { items: string[]; light?: boolean }) => (
  <ul className="space-y-3">{items.map((i) => (<li key={i} className="flex items-start gap-3 text-[16px]"><span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${light ? "bg-gold-1 text-ink" : "bg-emerald-600/10 text-emerald-700"}`}><Check size={13} strokeWidth={3} /></span><span className={light ? "text-white/90" : "text-ink-2"}>{i}</span></li>))}</ul>
);
export const Heading = ({ eyebrow, title, sub, action, center = false }: { eyebrow?: string; title: ReactNode; sub?: ReactNode; action?: ReactNode; center?: boolean }) => (
  <div className={`mb-12 flex flex-wrap items-end justify-between gap-6 ${center ? "justify-center text-center" : ""}`}>
    <div className={center ? "mx-auto max-w-3xl" : "max-w-3xl"}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className="h-lg">{title}</h2>
      {sub && <p className="mt-5 text-lg leading-relaxed text-muted">{sub}</p>}
    </div>
    {action}
  </div>
);
export const FaqList = ({ items }: { items: string[][] }) => (
  <div className="divide-y divide-ink/10 border-y border-ink/10">
    {items.map(([q, a]) => (
      <details key={q} className="group py-5">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl sm:text-2xl">{q}<span className="text-2xl text-muted transition group-open:rotate-45">+</span></summary>
        <p className="mt-3 max-w-3xl text-[16px] leading-relaxed text-muted">{a}</p>
      </details>
    ))}
  </div>
);
export const FinalCta = ({ title = "Hire EasyAgent, get it done.", sub = "Ready in two minutes. Describe the job, connect a tool, and let it get to work." }: { title?: string; sub?: string }) => (
  <section className="px-3 pb-6 sm:px-5">
    <div className="grad-gold mx-auto max-w-[1240px] rounded-[2rem] px-6 py-20 text-center sm:py-28">
      <h2 className="h-lg mx-auto max-w-3xl text-[#2a1b05]">{title}</h2>
      <p className="mx-auto mt-5 max-w-xl text-lg text-[#4a3510]">{sub}</p>
      <div className="mt-9"><Cta>Get started</Cta></div>
      <p className="mt-4 text-sm text-[#4a3510]">Free credits • Set up in 2 minutes • No card required</p>
    </div>
  </section>
);
