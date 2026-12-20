import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ROLES } from "@/lib/content";
import { Ticks, FinalCta, Cta } from "@/components/ui";

export const generateStaticParams = () => ROLES.map((r) => ({ slug: r.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const r = ROLES.find((x) => x.slug === slug); return { title: r ? `Hire EasyAgent as a ${r.title}` : "Role" };
}
export default async function Role({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const r = ROLES.find((x) => x.slug === slug); if (!r) notFound();
  return (<>
    <section className="container-x pb-16 pt-16 sm:pt-24">
      <Link href="/hire" className="text-sm text-muted hover:text-ink">← All roles</Link>
      <div className="mt-6 grid gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow mb-4">Hire EasyAgent as a</p>
          <h1 className="h-xl !text-5xl sm:!text-6xl lg:!text-7xl">{r.title}</h1>
          <p className="mt-6 text-xl text-muted">{r.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3"><Cta href={`/signup?job=${encodeURIComponent(r.tryPrompt)}&role=${r.slug}`}>Get started</Cta><Cta href="/pricing" className="btn-ghost">See pricing</Cta></div>
        </div>
        <div className="card p-8 sm:p-10">
          <p className="eyebrow">Job description</p>
          <h2 className="mt-2 text-4xl">{r.title}</h2>
          <p className="mt-2 text-sm text-muted">Hours: 24/7 · Start date: today · Reports to: you</p>
          <p className="mt-6 border-b border-ink/10 pb-6 text-xl">{r.summary}</p>
          <p className="eyebrow mt-6">Responsibilities</p>
          <div className="mt-3"><Ticks items={r.responsibilities} /></div>
          <p className="eyebrow mt-8">First job</p>
          <p className="mt-2 font-display text-2xl italic">{r.firstJob}</p>
          <p className="eyebrow mt-8">Works in</p>
          <div className="mt-3 flex flex-wrap gap-2">{r.tools.map((t) => <span key={t} className="rounded-full bg-moon px-3 py-1 text-sm">{t}</span>)}</div>
        </div>
      </div>
    </section>
    <section className="section bg-moon/60"><div className="container-x">
      <h2 className="h-lg mb-10 max-w-2xl">What changes on day one.</h2>
      <div className="grid gap-5 md:grid-cols-3">{r.bullets.map((b, n) => (<div key={b} className="card p-7"><span className="font-display text-5xl text-gold-2">{n + 1}</span><h3 className="mt-4 text-2xl">{b}</h3><p className="mt-2 text-muted">Set up in plain English, runs on your schedule, and waits for your OK on anything that leaves your company.</p></div>))}</div>
    </div></section>
    <FinalCta title={`Hire your ${r.title} today.`} />
  </>);
}
