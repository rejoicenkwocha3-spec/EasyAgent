import type { Metadata } from "next";
import Link from "next/link";
import { FinalCta, Heading } from "@/components/ui";
export const metadata: Metadata = { title: "Security" };
const blocks: [string, [string, string][]][] = [
  ["How we keep your data safe", [["Encryption", "Data moving in or out of EasyAgent is encrypted in transit, and storage is encrypted at rest by our database provider."], ["Infrastructure", "EasyAgent runs on managed cloud infrastructure. Your data is stored in your own isolated rows and is never mixed with anyone else's."], ["Access control", "Row-level security means users and systems only touch what they're explicitly allowed to. Approvals are built in."]]],
  ["Data governance & privacy", [["Data protection", "We do not sell your data. Your content is not used to train AI models."], ["Privacy controls", "You can edit or delete memory, agents and history. Contact us for data deletion or export requests."]]],
];
export default function Security() {
  return (<>
    <section className="container-x pb-12 pt-16 sm:pt-24"><p className="eyebrow mb-4">Security</p><h1 className="h-xl max-w-4xl">Built so you stay in control.</h1><p className="mt-6 max-w-2xl text-lg text-muted">Approvals, isolation and honest defaults. Here is how EasyAgent protects your work.</p></section>
    {blocks.map(([h, items]) => (<section key={h} className="container-x pb-14"><Heading title={h} /><div className="grid gap-5 md:grid-cols-3">{items.map(([t, d]) => <div key={t} className="card p-7"><h3 className="font-sans text-xl font-semibold">{t}</h3><p className="mt-2 text-muted">{d}</p></div>)}</div></section>))}
    <section className="container-x pb-14"><Heading title="Compliance" sub="We are transparent about where we are: EasyAgent has not yet completed third-party audits such as SOC 2. If your vendor review requires specific controls, contact us and we'll answer in writing." /></section>
    <section className="container-x pb-24"><div className="grad-sand rounded-3xl p-10"><h2 className="text-4xl">Questions? Talk to our security team.</h2><p className="mt-3 max-w-xl text-ink-2">Architecture details, custom requirements, vendor questionnaires: send them over.</p><Link href="/contact-sales" className="btn btn-dark mt-6">Contact security</Link></div></section>
    <FinalCta title="Your next hire is an @mention away." />
  </>);
}
