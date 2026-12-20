import Link from "next/link";
import type { Metadata } from "next";
import { Inbox, Video, Phone, Repeat, FileBarChart, MessagesSquare, Brain, Plug, ShieldCheck, Check } from "lucide-react";
import { Arrow, FinalCta, Heading } from "@/components/ui";
import { CHANGELOG } from "@/lib/content";
export const metadata: Metadata = { title: "Product" };

const groups: { icon: typeof Inbox; title: string; hire: [string, string]; items: [string, string, string?][] }[] = [
  { icon: Inbox, title: "Inbox & your day", hire: ["Executive Assistant", "/hire/executive-assistant"], items: [["Inbox triage", "Every email gets a label the moment it arrives."], ["Drafts in your voice", "Replies pre-drafted the way you write."], ["Daily brief", "Every morning: your day, what needs you, what's still open."], ["Reminders", "“Remind me Friday to send pricing.”"], ["Scheduling", "Finds times and drafts the invite.", "Soon"]] },
  { icon: Video, title: "Meetings", hire: ["Account Manager", "/hire/account-manager"], items: [["Meeting prep", "Who's coming and what's still open."], ["Follow-ups", "Recap emails and action items drafted after each call."], ["CRM updates", "Call notes ready to go in your CRM.", "Soon"], ["Joins your calls", "Zoom, Meet and Teams participant.", "Soon"]] },
  { icon: Phone, title: "Phone calls", hire: ["Receptionist", "/hire/receptionist"], items: [["Its own number", "A dedicated phone number.", "Soon"], ["Receptionist", "Picks up and books callers.", "Soon"], ["Call recap", "Who called and what's booked.", "Soon"]] },
  { icon: Repeat, title: "Repeat work", hire: ["Operations Manager", "/hire/operations-manager"], items: [["Scheduled routines", "Daily, weekly or monthly, set up in plain English."], ["Dry runs", "Run any routine now to see what it would do."], ["Delivered to your approvals inbox", "Results wait for your OK."], ["Event triggers", "When an email arrives or a message lands.", "Soon"]] },
  { icon: FileBarChart, title: "Reports & research", hire: ["Data Analyst", "/hire/data-analyst"], items: [["Reports and briefs", "Client reports and briefs in your format."], ["Web research", "Researches and summarises topics.", "Soon"], ["Data analysis", "Ask questions about data you provide."]] },
  { icon: MessagesSquare, title: "Ways to reach EasyAgent", hire: ["Anything else", "/hire/anything-else"], items: [["EasyAgent app", "Chat on the web, saved history."], ["Slack, SMS, email", "Reach your agent where you work.", "Soon"], ["Chrome extension", "EasyAgent inside Gmail.", "Soon"]] },
  { icon: Brain, title: "Teach EasyAgent", hire: ["Project Manager", "/hire/project-manager"], items: [["Role templates", "17 ready-made jobs, or write your own."], ["Custom agents", "Your own instructions and tone."], ["Memory you can edit", "Plain text you can read, fix or delete."]] },
  { icon: Plug, title: "Tools & integrations", hire: ["Any role", "/integrations"], items: [["Integrations", "Request access to the tools you use."], ["Choose your model", "Pick the model for each task.", "Soon"]] },
  { icon: ShieldCheck, title: "Admin & security", hire: ["See security", "/security"], items: [["Approvals", "Anything with outside impact waits for your OK."], ["Private stays private", "Row-level isolation per user."], ["Credits and usage", "Track every credit spent."]] },
];

export default function Product() {
  return (<>
    <section className="container-x pb-16 pt-16 text-center sm:pt-24">
      <h1 className="h-xl mx-auto max-w-4xl">One teammate. Every job.</h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">EasyAgent takes work off your plate across your inbox, your meetings, your reports and your routines. Here is everything it does today, and what's coming.</p>
    </section>
    <section className="container-x pb-20">
      <h2 className="h-lg mb-10 text-center">How EasyAgent works</h2>
      <div className="grid gap-5 md:grid-cols-3">{[["Ask on any channel", "Web chat today, with Slack, text, voice and email coming next."], ["EasyAgent does it your way", "With your Skills, Memory and Routines, it works the way you would."], ["Done in your tools", "Drafts and results land in your approvals inbox, ready to go."]].map(([t, d], n) => <div key={t} className="grad-sand rounded-3xl p-8"><span className="font-display text-6xl text-gold-2">{n + 1}</span><h3 className="mt-6 text-3xl">{t}</h3><p className="mt-3 text-ink-2">{d}</p></div>)}</div>
    </section>
    <section className="section bg-moon/60"><div className="container-x">
      <Heading eyebrow="Everything EasyAgent can do" title="One teammate. Every job." sub="The full list of what EasyAgent does today. Items marked Soon are on the roadmap." />
      <div className="grid gap-5 lg:grid-cols-2">
        {groups.map((g) => { const Icon = g.icon; return (
          <div key={g.title} className="card p-7">
            <div className="flex items-start justify-between gap-4"><div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-moon text-gold-2"><Icon size={21} /></span><h3 className="text-3xl">{g.title}</h3></div><Link href={g.hire[1]} className="shrink-0 text-xs font-semibold text-gold-2">Hire as {g.hire[0]} →</Link></div>
            <ul className="mt-6 divide-y divide-ink/10">{g.items.map(([t, d, tag]) => <li key={t} className="flex items-start gap-3 py-3"><Check size={17} className={`mt-1 shrink-0 ${tag ? "text-ink/25" : "text-emerald-600"}`} /><div><p className="font-semibold">{t} {tag && <span className="ml-1 rounded-full bg-gold-1/30 px-2 py-0.5 text-[11px] font-bold uppercase text-gold-2">{tag}</span>}</p><p className="text-[15px] text-muted">{d}</p></div></li>)}</ul>
          </div>); })}
      </div>
    </div></section>
    <section className="section"><div className="container-x">
      <Heading eyebrow="Just shipped" title="New in EasyAgent." sub="We keep improving, so your agents keep getting better at the work you hand off." action={<Arrow href="/changelog">See everything that's new</Arrow>} />
      <div className="grid gap-5 md:grid-cols-3">{CHANGELOG.slice(0, 3).map((c) => <div key={c.title} className="card p-7"><span className="rounded-full bg-gold-1/30 px-3 py-1 text-xs font-bold text-gold-2">{c.tag}</span><p className="mt-4 text-sm text-muted">{c.date}</p><h3 className="mt-1 text-3xl">{c.title}</h3><p className="mt-3 text-muted">{c.body}</p></div>)}</div>
    </div></section>
    <FinalCta />
  </>);
}
