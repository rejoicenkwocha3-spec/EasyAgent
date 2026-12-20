import Link from "next/link";
import type { Metadata } from "next";
import { ROLES, POSTS, PLAYBOOKS, COMPARES } from "@/lib/content";
export const metadata: Metadata = { title: "Sitemap" };
export default function Sitemap() {
  const g: [string, [string, string][]][] = [
    ["Company", [["Home", "/"], ["Product", "/product"], ["Pricing", "/pricing"], ["Enterprise", "/enterprise"], ["Integrations", "/integrations"], ["Security", "/security"], ["What's new", "/changelog"], ["Chrome Extension", "/chrome-extension"], ["Creators", "/creators"], ["Contact", "/contact"], ["Contact sales", "/contact-sales"], ["Docs", "/docs"]]],
    ["Roles", [["All roles", "/hire"], ...ROLES.map((r): [string, string] => [r.title, `/hire/${r.slug}`])]],
    ["Compare", COMPARES.map((c): [string, string] => [`vs ${c.name}`, `/compare/${c.slug}`])],
    ["Playbooks", PLAYBOOKS.map((c): [string, string] => [c.title, `/case-studies/${c.slug}`])],
    ["Blog", POSTS.map((c): [string, string] => [c.title, `/blog/${c.slug}`])],
    ["Legal", [["Privacy Policy", "/privacy"], ["Terms of Service", "/terms"]]],
  ];
  return (<section className="container-x pb-24 pt-16 sm:pt-24"><h1 className="h-xl">Sitemap.</h1><div className="mt-12 grid gap-10 md:grid-cols-3">{g.map(([t, l]) => <div key={t}><h2 className="font-sans text-lg font-semibold">{t}</h2><ul className="mt-3 space-y-2">{l.map(([a, h]) => <li key={h}><Link className="text-muted hover:text-ink" href={h}>{a}</Link></li>)}</ul></div>)}</div></section>);
}
