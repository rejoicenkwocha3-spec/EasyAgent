import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
export const metadata: Metadata = { title: "Chrome Extension" };
export default function Chrome() {
  return (<section className="container-x grid gap-12 pb-24 pt-16 sm:pt-24 lg:grid-cols-2"><div><span className="rounded-full bg-gold-1/30 px-3 py-1 text-xs font-bold uppercase text-gold-2">Coming soon</span><h1 className="h-xl mt-4">EasyAgent inside Gmail.</h1><p className="mt-6 max-w-md text-lg text-muted">Draft replies, summarise threads and hand off follow-ups without leaving your inbox. The extension isn't released yet: join the waitlist and we'll email you when it is.</p></div><ContactForm kind="chrome-waitlist" cta="Join the waitlist" /></section>);
}
