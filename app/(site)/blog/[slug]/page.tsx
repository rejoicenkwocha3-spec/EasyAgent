import Link from "next/link";
import { notFound } from "next/navigation";
import { POSTS } from "@/lib/content";
import { FinalCta } from "@/components/ui";
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));
export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = POSTS.find((x) => x.slug === slug); if (!p) notFound();
  return (<>
    <article className="container-x max-w-2xl pb-20 pt-16 sm:pt-24">
      <Link href="/blog" className="text-sm text-muted">← Blog</Link>
      <p className="eyebrow mb-3 mt-8">{p.cat}</p><h1 className="h-lg">{p.title}</h1><p className="mt-4 text-sm text-muted">{p.date} · {p.read} read</p>
      <div className="mt-10 space-y-6 text-[18px] leading-8 text-ink-2">{p.body.map((b, i) => <p key={i}>{b}</p>)}</div>
    </article><FinalCta /></>);
}
