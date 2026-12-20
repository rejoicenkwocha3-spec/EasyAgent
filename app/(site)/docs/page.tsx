import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Docs" };
const s = [
  ["Getting started", "Create an account, pick a role template and send your first message. New accounts include free credits for 7 days."],
  ["Agents", "An agent is a job description: a name, instructions and an approval setting. Create one from a role template or from scratch."],
  ["Chat", "Chat with any agent. Conversations are saved, and each reply uses credits based on the work done."],
  ["Routines", "Attach a prompt to an agent and run it on demand or on a schedule. Results arrive in your approvals inbox."],
  ["Memory", "Plain-text facts EasyAgent applies to every job. Edit or delete them any time."],
  ["Approvals", "Anything with outside impact waits here for your approve or reject."],
  ["Credits & billing", "Credits measure work done. Upgrade from the billing page; credits are applied after payment is confirmed."],
];
export default function Docs() {
  return (<section className="container-x max-w-3xl pb-24 pt-16 sm:pt-24"><h1 className="h-xl">Docs.</h1><div className="mt-12 space-y-8">{s.map(([t, d]) => <div key={t} id={t.toLowerCase().replace(/\W+/g, "-")}><h2 className="text-3xl">{t}</h2><p className="mt-2 text-lg text-muted">{d}</p></div>)}</div><Link href="/signup" className="btn btn-dark mt-12">Get started</Link></section>);
}
