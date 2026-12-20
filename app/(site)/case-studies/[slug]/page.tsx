import Link from "next/link";
import { notFound } from "next/navigation";
import { PLAYBOOKS } from "@/lib/content";
import { Ticks, FinalCta } from "@/components/ui";
export const generateStaticParams = () => PLAYBOOKS.map((p) => ({ slug: p.slug }));
export default async function Playbook({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = PLAYBOOKS.find((x) => x.slug === slug); if (!p) notFound();
  return (<>
    <article className="container-x max-w-3xl pb-20 pt-16 sm:pt-24">
      <Link href="/case-studies" className="text-sm text-muted">← All playbooks</Link>
      <p className="eyebrow mb-3 mt-8">{p.tag}</p><h1 className="h-lg">{p.title}</h1><p className="mt-6 text-xl text-muted">{p.body}</p>
      <h2 className="mt-12 text-3xl">How to set it up</h2>
      <div className="mt-5"><Ticks items={["Describe the job in plain English.", "Add the rules and tone to memory.", "Run it manually once and review the output.", "Schedule it as a routine, with approvals on."]} /></div>
      <p className="mt-10 rounded-2xl bg-moon p-5 text-sm text-muted">This is an illustrative playbook, not a customer story. Results depend on your data and setup.</p>
    </article>
    <FinalCta />
  </>);
}
