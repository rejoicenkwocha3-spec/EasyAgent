import type { Metadata } from "next";
export const metadata: Metadata = { title: "Privacy Policy" };
export default function Page() {
  return (<article className="container-x max-w-3xl pb-24 pt-16 sm:pt-24"><h1 className="h-lg">Privacy Policy</h1><p className="mt-3 text-sm text-muted">Last updated: December 2026</p>
    <div className="mt-10 space-y-6 text-[17px] leading-8 text-ink-2"><p>We collect the information you give us (account details, content you create, messages you send to agents) and basic usage data such as credits consumed.</p><p>We use it to run the service, to keep it secure and to bill you. We do not sell your data and we do not use your content to train AI models.</p><p>Your content is processed by our AI provider to generate responses. You can edit or delete memory, agents and history in the app, and contact support@easyagent.ai for deletion or export requests.</p></div>
    <p className="mt-10 rounded-2xl bg-moon p-5 text-sm text-muted">This is a starter document and should be reviewed by qualified counsel before launch.</p></article>);
}
