import type { Metadata } from "next";
export const metadata: Metadata = { title: "Terms of Service" };
export default function Page() {
  return (<article className="container-x max-w-3xl pb-24 pt-16 sm:pt-24"><h1 className="h-lg">Terms of Service</h1><p className="mt-3 text-sm text-muted">Last updated: December 2026</p>
    <div className="mt-10 space-y-6 text-[17px] leading-8 text-ink-2"><p>By using EasyAgent you agree to use it lawfully and to review outputs before relying on them. AI output can be wrong; you are responsible for approving anything sent on your behalf.</p><p>Paid plans renew monthly until cancelled. Credits refresh each cycle and do not roll over. Free credits expire after 7 days.</p><p>We may update the service and these terms. Contact support@easyagent.ai with questions.</p></div>
    <p className="mt-10 rounded-2xl bg-moon p-5 text-sm text-muted">This is a starter document and should be reviewed by qualified counsel before launch.</p></article>);
}
