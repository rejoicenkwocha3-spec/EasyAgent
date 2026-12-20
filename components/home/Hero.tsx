"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

const chips = ["Chase invoices", "Answer leads", "Client reports", "Watch ad spend", "Get reviews", "Find customers", "Plan social posts", "Track competitors", "Update my CRM", "Call follow-ups"];
const prompts: Record<string, string> = {
  "Chase invoices": "Every Monday, chase my overdue invoices politely until they're paid.",
  "Answer leads": "Reply to every new lead within five minutes and book a call.",
  "Client reports": "Every Friday, send each client a report of their results.",
  "Watch ad spend": "Every morning, check my ad spend and flag anything wasting money.",
  "Get reviews": "Ask every happy customer for a review once the job is done.",
  "Find customers": "Each week, find 20 businesses like my best customers and draft intros.",
  "Plan social posts": "Draft next week's social posts for my approval every Sunday.",
  "Track competitors": "Every Monday, brief me on what my competitors changed.",
  "Update my CRM": "After every call and email thread, update my CRM.",
  "Call follow-ups": "After every client call, send the recap and next steps.",
};

export default function Hero() {
  const [job, setJob] = useState("");
  const router = useRouter();
  const go = (e: React.FormEvent) => { e.preventDefault(); router.push(`/signup${job.trim() ? `?job=${encodeURIComponent(job.trim())}` : ""}`); };
  return (
    <section className="relative overflow-hidden">
      <div className="container-x pb-10 pt-14 text-center sm:pt-20">
        <h1 className="h-xl reveal mx-auto max-w-5xl">
          Hire EasyAgent,<br /><span className="bg-gradient-to-b from-gold-1 to-gold-2 bg-clip-text text-transparent">get it done.</span>
        </h1>
        <p className="reveal mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl" style={{ animationDelay: ".08s" }}>
          EasyAgent is the AI employee that plugs into your tools, learns how you work, and takes real work off your plate.
        </p>
        <form onSubmit={go} className="reveal mx-auto mt-12 max-w-[1000px] rounded-[2rem] bg-gradient-to-br from-[#F0D7A3] via-[#E6BB82] to-[#DB9E62] p-3 shadow-card sm:p-5" style={{ animationDelay: ".16s" }}>
          <div className="rounded-3xl bg-white p-4 text-left shadow-card sm:p-6">
            <label htmlFor="job" className="sr-only">The job you want EasyAgent to start on</label>
            <textarea id="job" value={job} onChange={(e) => setJob(e.target.value)} rows={3} placeholder="Chase late invoices every week."
              className="w-full resize-none bg-transparent font-sans text-lg outline-none placeholder:text-ink/40 sm:text-xl" />
            <div className="flex justify-end"><button className="btn btn-dark" type="submit">Get started <ArrowRight size={17} /></button></div>
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-2.5">
            {chips.map((c) => (
              <button type="button" key={c} onClick={() => setJob(prompts[c])} className="rounded-full bg-cream px-5 py-2.5 text-[15px] font-medium text-ink shadow-sm transition hover:-translate-y-0.5 hover:bg-white">{c}</button>
            ))}
          </div>
        </form>
        <p className="mt-6 text-sm text-muted">Free credits • Set up in 2 minutes • No card required</p>
      </div>
    </section>
  );
}
