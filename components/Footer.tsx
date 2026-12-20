import Link from "next/link";
import Logo from "./Logo";
import { NAV_ROLES } from "@/lib/content";

const col = (title: string, items: [string, string][]) => (
  <div>
    <h4 className="mb-4 font-sans text-sm font-semibold text-ink">{title}</h4>
    <ul className="space-y-2.5">{items.map(([l, h]) => (<li key={l}><Link href={h} className="text-[15px] text-muted transition hover:text-ink">{l}</Link></li>))}</ul>
  </div>
);

export default function Footer() {
  const roles: [string, string][] = [["Paid ads", "/hire/media-buyer"], ["Account management", "/hire/account-manager"], ["Client reporting", "/hire/marketing-analyst"], ["Lead gen & outreach", "/hire/sales-development-rep"], ["Inbox & calendar", "/hire/executive-assistant"], ["Data analysis", "/hire/data-analyst"], ["Calls & bookings", "/hire/receptionist"], ["See every role", "/hire"]];
  void NAV_ROLES;
  return (
    <footer className="border-t border-ink/10 bg-cream pt-16">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(5,1fr)]">
          <div className="max-w-xs"><Logo /><p className="mt-4 text-[15px] leading-relaxed text-muted">The AI employee that plugs into your tools, learns how you work, and takes real work off your plate.</p></div>
          {col("Hire EasyAgent for", roles)}
          {col("Product", [["Overview", "/product"], ["Integrations", "/integrations"], ["Pricing", "/pricing"], ["Security", "/security"], ["Chrome Extension", "/chrome-extension"], ["What's new", "/changelog"]])}
          {col("Compare", [["vs AI chatbots", "/compare/chatbots"], ["vs Workflow builders", "/compare/workflow-builders"], ["vs Virtual assistants", "/compare/virtual-assistants"], ["Enterprise", "/enterprise"], ["Playbooks", "/case-studies"], ["Contact Sales", "/contact-sales"]])}
          {col("Resources", [["Docs", "/docs"], ["Blog", "/blog"], ["Contact", "/contact"], ["Creators", "/creators"], ["Sitemap", "/sitemap"]])}
          {col("Legal", [["Privacy Policy", "/privacy"], ["Security", "/security"], ["Terms of Service", "/terms"]])}
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-ink/10 py-8 text-sm text-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} EasyAgent. All rights reserved.</p>
          <p>Built with approvals on by default. Your data is never used to train models.</p>
        </div>
      </div>
    </footer>
  );
}
