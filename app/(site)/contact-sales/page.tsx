import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { Ticks } from "@/components/ui";
export const metadata: Metadata = { title: "Contact sales" };
export default function Sales() {
  return (<section className="container-x grid gap-12 pb-24 pt-16 sm:pt-24 lg:grid-cols-2"><div><p className="eyebrow mb-4">Enterprise</p><h1 className="h-xl">Book a demo.</h1><p className="mt-6 max-w-md text-lg text-muted">We'll walk through how EasyAgent takes on your team's work, and how IT stays in control.</p><div className="mt-8"><Ticks items={["Custom credits and billing", "Security questionnaire support", "Onboarding for your team"]} /></div></div><ContactForm kind="sales" cta="Request a demo" showCompany /></section>);
}
