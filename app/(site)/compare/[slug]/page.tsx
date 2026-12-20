import Link from "next/link";
import { notFound } from "next/navigation";
import { COMPARES } from "@/lib/content";
import { FinalCta } from "@/components/ui";
export const generateStaticParams = () => COMPARES.map((c) => ({ slug: c.slug }));
export default async function Compare({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const c = COMPARES.find((x) => x.slug === slug); if (!c) notFound();
  return (<>
    <section className="container-x max-w-4xl pb-20 pt-16 sm:pt-24"><p className="eyebrow mb-3">Compare</p><h1 className="h-lg">EasyAgent vs {c.name}</h1><p className="mt-5 text-lg text-muted">A fair look at where each approach fits.</p>
      <div className="card mt-10 overflow-x-auto"><table className="w-full min-w-[560px] text-left"><thead><tr className="border-b border-ink/10 text-sm text-muted"><th className="p-4" /><th className="p-4 text-ink">EasyAgent</th><th className="p-4 capitalize">{c.name}</th></tr></thead><tbody>{c.rows.map(([a, b, d]) => <tr key={a} className="border-b border-ink/10 last:border-0"><td className="p-4 font-medium">{a}</td><td className="p-4">{b}</td><td className="p-4 text-muted">{d}</td></tr>)}</tbody></table></div>
      <p className="mt-6 text-sm text-muted">Comparisons are general and may not describe every product in the category.</p>
      <Link href="/pricing" className="mt-6 inline-block font-semibold">See pricing →</Link></section><FinalCta /></>);
}
