import { redirect } from "next/navigation";
import AppShell from "@/components/AppShell";
import { requireUser } from "@/lib/supabase/server";
import { getSub, remaining, isAdminEmail } from "@/lib/credits";

export const dynamic = "force-dynamic";
export const metadata = { title: { default: "App", template: "%s | EasyAgent" }, robots: { index: false } };

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { sb, user } = await requireUser();
  if (!user) redirect("/login");
  const [sub, { count: pending }, { count: unread }] = await Promise.all([
    getSub(user.id, sb),
    sb.from("approvals").select("id", { count: "exact", head: true }).eq("status", "pending"),
    sb.from("notifications").select("id", { count: "exact", head: true }).eq("read", false),
  ]);
  return <AppShell remaining={remaining(sub)} total={sub?.credits_total ?? 0} plan={sub?.plan ?? "free"} pending={pending ?? 0} unread={unread ?? 0} admin={isAdminEmail(user.email)}>{children}</AppShell>;
}
