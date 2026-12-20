import Link from "next/link";
import type { Metadata } from "next";
import { ROLES } from "@/lib/content";
import { FinalCta } from "@/components/ui";
export const metadata: Metadata = { title: "Hire EasyAgent for every role" };
export default function Hire() {
  return (<>
    <section className="container-x pb-12 pt-16 text-center sm:pt-24">
      <p className="eyebrow mb-4">Roles</p>
      <h1 className="h-xl mx-auto max-w-4xl">The AI teammate for every team.</h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">See how EasyAgent combines skills, memory and routines into workflows that do the work for you.</p>
    </section>
    <section className="container-x grid gap-5 pb-24 sm:grid-cols-2 lg:grid-cols-3">
      {ROLES.map((r) => (
        <Link key={r.slug} href={`/hire/${r.slug}`} className="card group p-7 transition hover:-translate-y-1">
          <h2 className="text-3xl">{r.title}</h2><p className="mt-2 text-muted">{r.tagline}</p>
          <ul className="mt-5 space-y-2 text-[15px] text-ink-2">{r.bullets.map((b) => <li key={b} className="flex gap-2"><span className="text-emerald-600">✓</span>{b}</li>)}</ul>
          <p className="mt-6 text-sm font-semibold">See the job →</p>
        </Link>
      ))}
    </section>
    <FinalCta />
  </>);
}
