import type { Metadata } from "next";
import { CHANGELOG } from "@/lib/content";
export const metadata: Metadata = { title: "What's new" };
export default function Changelog() {
  return (<section className="container-x max-w-3xl pb-24 pt-16 sm:pt-24"><h1 className="h-xl">What's new.</h1><p className="mt-5 text-lg text-muted">Everything we've shipped.</p>
    <div className="mt-12 space-y-6">{CHANGELOG.map((c) => <div key={c.title} className="card p-7"><div className="flex items-center gap-3"><span className="rounded-full bg-gold-1/30 px-3 py-1 text-xs font-bold text-gold-2">{c.tag}</span><span className="text-sm text-muted">{c.date}</span></div><h2 className="mt-3 text-3xl">{c.title}</h2><p className="mt-2 text-muted">{c.body}</p></div>)}</div></section>);
}
