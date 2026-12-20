import Link from "next/link";
import type { Metadata } from "next";
import { POSTS } from "@/lib/content";
export const metadata: Metadata = { title: "Blog" };
const cats = ["AI Productivity", "AI Automation", "AI Tools", "AI Agents"];
export default async function Blog({ searchParams }: { searchParams: Promise<{ cat?: string }> }) {
  const { cat } = await searchParams;
  const list = cat ? POSTS.filter((p) => p.cat === cat) : POSTS;
  return (<>
    <section className="container-x pb-10 pt-16 sm:pt-24"><h1 className="h-xl">The EasyAgent blog.</h1>
      <div className="mt-8 flex flex-wrap gap-2"><Link href="/blog" className={`rounded-full border px-4 py-2 text-sm ${!cat ? "bg-ink text-white" : "border-ink/15"}`}>All</Link>{cats.map((c) => <Link key={c} href={`/blog?cat=${encodeURIComponent(c)}`} className={`rounded-full border px-4 py-2 text-sm ${cat === c ? "bg-ink text-white" : "border-ink/15"}`}>{c}</Link>)}</div></section>
    <section className="container-x grid gap-5 pb-24 md:grid-cols-2 lg:grid-cols-3">
      {list.map((p) => (<Link key={p.slug} href={`/blog/${p.slug}`} className="card p-7 transition hover:-translate-y-1"><p className="eyebrow">{p.cat}</p><h2 className="mt-3 text-3xl leading-tight">{p.title}</h2><p className="mt-4 text-sm text-muted">{p.date} · {p.read} read</p></Link>))}
      {list.length === 0 && <p className="text-muted">No posts in this topic yet.</p>}
    </section></>);
}
