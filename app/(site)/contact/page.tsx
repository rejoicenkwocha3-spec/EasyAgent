import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
export const metadata: Metadata = { title: "Contact" };
export default function Contact() {
  return (<section className="container-x grid gap-12 pb-24 pt-16 sm:pt-24 lg:grid-cols-2"><div><h1 className="h-xl">Talk to us.</h1><p className="mt-6 max-w-md text-lg text-muted">Questions, feedback or support: tell us what you need and we'll get back to you by email.</p></div><ContactForm kind="contact" /></section>);
}
