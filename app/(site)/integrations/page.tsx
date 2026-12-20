import type { Metadata } from "next";
import { INTEGRATIONS } from "@/lib/content";
import { FinalCta } from "@/components/ui";
export const metadata: Metadata = { title: "Integrations" };
export default function Integrations() {
  return (<>
    <section className="container-x pb-10 pt-16 text-center sm:pt-24"><p className="eyebrow mb-4">Integrations</p><h1 className="h-xl mx-auto max-w-4xl">Works in the tools you already run.</h1><p className="mx-auto mt-6 max-w-2xl text-lg text-muted">Connected through your existing accounts and permissions, so EasyAgent only sees what you're already allowed to see.</p></section>
    <section className="container-x grid gap-4 pb-24 sm:grid-cols-2 lg:grid-cols-4">
      {INTEGRATIONS.map((n) => (<div key={n} className="card p-6"><div className="grid h-12 w-12 place-items-center rounded-xl bg-moon font-display text-2xl text-gold-2">{n[0]}</div><h2 className="mt-4 font-sans text-lg font-semibold">{n}</h2><p className="mt-1 text-sm text-muted">Integrate {n} into your EasyAgent workflows.</p><p className="mt-3 text-xs font-semibold text-gold-2">Request access in the app</p></div>))}
    </section>
    <FinalCta />
  </>);
}
