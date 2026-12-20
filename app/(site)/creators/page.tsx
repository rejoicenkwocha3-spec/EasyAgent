import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { Ticks } from "@/components/ui";
export const metadata: Metadata = { title: "Creators & partners" };
export default function Creators() {
  return (<section className="container-x grid gap-12 pb-24 pt-16 sm:pt-24 lg:grid-cols-2"><div><p className="eyebrow mb-4">Creators & partners</p><h1 className="h-xl">Share EasyAgent with your audience.</h1><p className="mt-6 max-w-md text-lg text-muted">Teach people how to put an AI employee to work. Tell us about your channel and we'll be in touch about partnership options.</p><div className="mt-8"><Ticks items={["Early access to new features", "Resources for your audience", "Direct line to the team"]} /></div></div><ContactForm kind="creators" cta="Apply" /></section>);
}
