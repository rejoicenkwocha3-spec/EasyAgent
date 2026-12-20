import "server-only";
import { supabaseAdmin } from "@/lib/supabase/server";

export type Sub = { plan: string; status: string; credits_total: number; credits_used: number; period_end: string };

export async function getSub(userId: string, client?: { from: ReturnType<typeof supabaseAdmin>["from"] }): Promise<Sub | null> {
  const { data } = await (client ?? supabaseAdmin()).from("subscriptions").select("plan,status,credits_total,credits_used,period_end").eq("user_id", userId).maybeSingle();
  return data as Sub | null;
}
export const remaining = (s: Sub | null) => (!s || new Date(s.period_end) < new Date() ? 0 : Math.max(0, s.credits_total - s.credits_used));

/** Returns remaining credits after spending, or -1 if there were not enough. Atomic in SQL. */
export async function spend(userId: string, amount: number, kind: string, meta?: Record<string, unknown>) {
  const { data, error } = await supabaseAdmin().rpc("consume_credits", { p_user: userId, p_amount: amount, p_kind: kind, p_meta: meta ?? null });
  if (error) throw error;
  return data as number;
}

export const isAdminEmail = (email?: string | null) => !!email && (process.env.ADMIN_EMAILS || "").toLowerCase().split(",").map((s) => s.trim()).includes(email.toLowerCase());
