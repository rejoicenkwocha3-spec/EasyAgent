import Link from "next/link";
import type { Metadata } from "next";
import { PLAYBOOKS } from "@/lib/content";
import { FinalCta } from "@/components/ui";
export const metadata: Metadata = { title: "Playbooks" };
export default function Playbooks() {
  return (<>
    <section className="container-x pb-10 pt-16 text-center sm:pt-24"><p className="eyebrow mb-4">Playbooks</p><h1 className="h-xl mx-auto max-w-4xl">Proven jobs to hand over first.</h1><p className="mx-auto mt-6 max-w-2xl text-lg text-muted">Illustrative scenarios showing how teams can structure common jobs. These are playbooks, not customer testimonials.</p></section>
    <section className="container-x grid gap-5 pb-24 sm:grid-cols-2 lg:grid-cols-4">
      {PLAYBOOKS.map((p) => (<Link key={p.slug} href={`/case-studies/${p.slug}`} className="grad-sand flex min-h-[300px] flex-col justify-between rounded-3xl p-7 transition hover:-translate-y-1"><span className="w-fit rounded-full bg-white/70 px-3 py-1 text-xs font-semibold">{p.tag}</span><div><h2 className="text-3xl leading-tight">{p.title}</h2><p className="mt-4 text-sm font-semibold">Read playbook →</p></div></Link>))}
    </section>
    <FinalCta />
  </>);
}
