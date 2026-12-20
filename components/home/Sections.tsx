import Link from "next/link";
import { Receipt, Inbox, BarChart3, Megaphone, Star, Search, Share2, Radar, Database, PhoneCall, Video, MessageSquare, Brain, Repeat, Sparkles, Eye, AppWindow, Phone, Lock, ShieldCheck, Hand, Check } from "lucide-react";
import { Arrow, Cta, FaqList, Heading, Ticks } from "@/components/ui";
import { FAQ, INTEGRATIONS } from "@/lib/content";
import { PLANS, FREE_CREDITS } from "@/lib/site";

const jobs = [
  [Receipt, "Invoice chaser", "Every Monday I chase overdue invoices, politely, until they're paid."],
  [Inbox, "Lead responder", "I reply to every new lead within five minutes, nights and weekends too, and book the call."],
  [BarChart3, "Client reporter", "Every Friday I send each client a report from their ad accounts."],
  [Megaphone, "Ad spend watchdog", "Every morning I check your ad spend and flag anything wasting money."],
  [Star, "Review collector", "I ask every happy customer for a review once the job is done."],
  [Search, "Prospector", "Each week I find 20 businesses like your best customers and draft the intros."],
  [Share2, "Social planner", "I draft next week's social posts for you or each client, ready for your OK."],
  [Radar, "Competitor tracker", "Every Monday I brief you on what your competitors changed."],
  [Database, "CRM keeper", "I update your CRM after every call and email thread, so nothing slips."],
  [PhoneCall, "Follow-up writer", "After every client call I send the recap and the next steps."],
] as const;

export function Jobs() {
  return (
    <section className="section bg-moon/60">
      <div className="container-x">
        <Heading title="I take on any job in your business." sub="The jobs people give me most. Tell me once and I take it from there." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {jobs.map(([Icon, t, d]) => (
            <div key={t} className="card p-6 transition hover:-translate-y-1">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-moon text-gold-2"><Icon size={22} /></span>
              <h3 className="mt-5 text-2xl">{t}</h3><p className="mt-2 text-[15px] leading-relaxed text-muted">{d}</p>
            </div>
          ))}
          <Link href="/signup" className="grad-gold flex flex-col justify-between rounded-3xl p-6 text-[#2a1b05] transition hover:-translate-y-1 sm:col-span-2 lg:col-span-2">
            <div><Sparkles /><h3 className="mt-4 text-3xl">Any role, any job</h3><p className="mt-2 max-w-sm text-[15px]">Don't see yours? Describe the work in plain English and I take it from there.</p></div>
            <ul className="mt-6 flex flex-wrap gap-2 text-sm font-medium">{["Your process, your rules", "I work in the tools you use", "Change it anytime"].map((x) => <li key={x} className="rounded-full bg-white/60 px-3 py-1.5">{x}</li>)}</ul>
          </Link>
        </div>
        <div className="mt-10 text-center"><Cta>Get started</Cta></div>
      </div>
    </section>
  );
}

export function Tools() {
  return (
    <section className="section">
      <div className="container-x">
        <Heading title="I work in the tools you already use." sub="Gmail, Outlook, Slack, your CRM, your calendar and your docs, plus many more. Connections use your own accounts and permissions." action={<Arrow href="/integrations">See all integrations</Arrow>} />
        <div className="flex flex-wrap gap-3">{INTEGRATIONS.slice(0, 22).map((n) => <span key={n} className="rounded-full border border-ink/10 bg-white px-5 py-3 text-[15px] font-medium shadow-sm">{n}</span>)}</div>
      </div>
    </section>
  );
}

const reach: [typeof MessageSquare, string, string, string][] = [
  [MessageSquare, "Message me wherever you work", "Chat with me on the web today. Slack, text and email channels are coming next.", "Web chat live"],
  [Phone, "I make and take calls", "I answer calls on my own number, take messages and book the meeting.", "Coming soon"],
  [Video, "I join your meetings", "Invite me to a Zoom or Meet. I take the notes and send the follow-up.", "Coming soon"],
];
export function Reach() {
  return (
    <section className="section">
      <div className="container-x">
        <Heading title="Text, call or meet with me." sub="Reach me the way you reach the rest of your team." />
        <div className="grid gap-5 md:grid-cols-3">
          {reach.map(([Icon, t, d, tag]) => (
            <div key={t} className="grad-sand rounded-3xl p-8">
              <div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/70"><Icon size={22} /></span><span className={`rounded-full px-3 py-1 text-xs font-semibold ${tag === "Web chat live" ? "bg-emerald-700 text-white" : "bg-white/70 text-[#5a3407]"}`}>{tag}</span></div>
              <h3 className="mt-16 text-3xl leading-tight">{t}</h3><p className="mt-3 text-[16px] text-ink-2">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const bring: [typeof Brain, string, string, string, string?][] = [
  [Sparkles, "Skills", "40+ jobs I already know, plus any you teach me.", "text-violet-600"],
  [Brain, "Memory", "I remember your clients and how you like things done.", "text-amber-500"],
  [Repeat, "Routines", "Recurring work done on schedule, even overnight.", "text-emerald-600"],
  [Eye, "Watch and Learn", "Show me a task once and I'll take it from there.", "text-blue-600", "Soon"],
  [Video, "Meetings", "I take the notes and send the follow-ups for you.", "text-red-500", "Soon"],
  [Phone, "Phone calls", "Hand me your phone work, like booking times with callers.", "text-teal-600", "Soon"],
  [AppWindow, "Apps", "I build simple internal tools on the apps you already use.", "text-purple-600", "Soon"],
];
export function Bring() {
  return (
    <section className="section">
      <div className="container-x">
        <Heading title="What I bring to the job." sub="Each one means more of your work gets done without you, from your calls to your recurring reports." action={<Arrow href="/product">See what I can do</Arrow>} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {bring.map(([Icon, t, d, c, tag]) => (
            <div key={t} className="rounded-3xl border border-ink/10 bg-[#F9F6EF] p-6">
              <Icon className={c} size={26} />
              <h3 className="mt-8 flex items-center gap-2 font-sans text-xl font-semibold">{t}{tag && <span className="rounded-full bg-gold-1/30 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-gold-2">{tag}</span>}</h3>
              <p className="mt-2 text-[15px] text-muted">{d}</p>
            </div>
          ))}
          <Link href="/signup" className="grad-sand flex flex-col justify-between rounded-3xl border border-gold-1/50 p-6">
            <p className="rounded-2xl bg-white px-4 py-3 text-[15px] shadow-sm">What should I take on first?</p>
            <span className="mt-8 font-semibold">Get started →</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Memory() {
  return (
    <section className="section bg-moon/60">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow mb-4">Memory</p>
          <h2 className="h-lg">I learn how you work.</h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">I remember your clients, your rules and your preferences, and I get better every week. Everything I remember is plain text you can read, edit or delete.</p>
          <div className="mt-8"><Ticks items={["Saved as editable memory", "Applied to every future job", "Never used to train models"]} /></div>
        </div>
        <div className="grad-peach rounded-[2rem] p-8 sm:p-12">
          <div className="rounded-3xl bg-white p-8 shadow-card">
            <Brain className="text-gold-2" />
            <p className="mt-5 font-display text-3xl leading-tight">“Never email clients after 6 PM.”</p>
            <p className="mt-4 text-sm font-medium text-emerald-700">Saved to my memory · applies to every job</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Steps() {
  const s = [
    ["Connect your tools", "Your inbox, calendar, CRM and the apps you already use, in a few clicks.", "4 tools connected"],
    ["Tell me what to do", "Describe the work in plain English, and when you want to be involved.", "Job running"],
    ["I get to work", "I work every day, and anything with outside impact waits for your OK.", "Waiting for your OK"],
  ];
  return (
    <section className="grad-gold py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[5fr_7fr]">
        <div>
          <h2 className="h-xl !text-5xl text-[#2a1405] sm:!text-6xl lg:!text-7xl">I'm up and running in two minutes.</h2>
          <p className="mt-6 max-w-md text-lg text-[#4a3510]">No onboarding project, no training week. Connect your tools, tell me what to do and I get to work.</p>
          <div className="mt-8"><Cta>Get started</Cta></div>
          <p className="mt-4 text-sm text-[#4a3510]">Free credits • Set up in 2 minutes</p>
        </div>
        <ol className="space-y-4">
          {s.map(([t, d, tag], n) => (
            <li key={t} className="flex gap-5 rounded-3xl bg-[#FDF8EA] p-6 shadow-card sm:p-8">
              <span className="font-display text-5xl text-gold-2">{n + 1}</span>
              <div><div className="flex flex-wrap items-center justify-between gap-3"><h3 className="font-sans text-2xl font-semibold">{t}</h3><span className="rounded-full bg-gold-1/30 px-3 py-1 text-xs font-semibold text-gold-2">{tag}</span></div><p className="mt-2 text-[16px] text-muted">{d}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Trust() {
  return (
    <section className="bg-night py-20 text-white sm:py-28">
      <div className="container-x">
        <h2 className="h-lg max-w-3xl">I work for you. Not against your privacy.</h2>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/[.04] p-8">
            <ShieldCheck className="text-gold-1" /><h3 className="mt-6 text-4xl leading-tight">I keep it isolated.</h3>
            <p className="mt-4 text-white/70">Every workspace is locked down with row-level security, so people only ever see their own data.</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/[.04] p-8">
            <Lock className="text-gold-1" /><h3 className="mt-6 text-4xl leading-tight">I keep it private.</h3>
            <p className="mt-3 text-white/70">Your data is yours. I never make it anyone else's product.</p>
            <div className="mt-6"><Ticks light items={["Encrypted in transit.", "Never sold to anyone.", "Never shared.", "Never used to train models."]} /></div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/[.04] p-8">
            <Hand className="text-gold-1" /><h3 className="mt-6 text-4xl leading-tight">You stay in control.</h3>
            <p className="mt-3 text-white/70">Anything with outside impact waits for your OK.</p>
            <ol className="mt-6 space-y-3">{["I prep the work", "You approve it", "Then it goes out"].map((x, n) => <li key={x} className={`flex items-center gap-3 rounded-full border px-4 py-3 ${n === 1 ? "border-gold-1 bg-gradient-to-r from-gold-1 to-[#f3c96a] font-semibold text-ink" : "border-white/15"}`}><span className="grid h-7 w-7 place-items-center rounded-full bg-black/30 text-sm text-white">{n + 1}</span>{x}</li>)}</ol>
          </div>
        </div>
        <div className="mt-8"><Link href="/security" className="font-semibold text-gold-1">Read about security →</Link></div>
      </div>
    </section>
  );
}

export function PricingPreview() {
  return (
    <section className="section">
      <div className="container-x">
        <Heading title="Start free. Plans from $47 a month." sub={`Start with ${FREE_CREDITS} free credits. Then pick a plan with the monthly credits you need.`} action={<Arrow href="/pricing">See full pricing</Arrow>} />
        <div className="grid gap-5 lg:grid-cols-4">
          <div className="card p-7"><h3 className="text-3xl">Free</h3><p className="mt-1 text-sm text-muted">Give me real work before you pay.</p><p className="mt-6 font-display text-6xl">$0</p><p className="rounded-xl bg-moon px-4 py-3 text-sm"><b>{FREE_CREDITS} credits</b> free for 7 days</p><Cta className="btn-dark mt-6 w-full">Get started</Cta></div>
          {PLANS.map((p) => (
            <div key={p.id} className={`rounded-3xl border p-7 shadow-card ${p.id === "growth" ? "border-gold-1 bg-gradient-to-b from-[#FFFBEF] to-[#FCEFCF]" : "border-ink/10 bg-white"}`}>
              <h3 className="text-3xl">{p.name}</h3><p className="mt-1 text-sm text-muted">{p.blurb}</p>
              <p className="mt-6 font-display text-6xl">${p.price}<span className="font-sans text-base text-muted"> /mo</span></p>
              <p className="rounded-xl bg-moon px-4 py-3 text-sm"><b>{p.credits.toLocaleString()} credits</b> / month</p>
              <Cta href={`/signup?plan=${p.id}`} className="btn-dark mt-6 w-full">Get started</Cta>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeFaq() {
  return (<section className="section"><div className="container-x max-w-4xl"><Heading title="Questions people ask me" /><FaqList items={FAQ} /></div></section>);
}
void Check;
