import "server-only";
import crypto from "node:crypto";
import { PLANS } from "@/lib/site";
import { supabaseAdmin } from "@/lib/supabase/server";

/** Verifies the Stripe-Signature header (v1 HMAC-SHA256) with a 5 minute tolerance. */
export function verifyStripe(raw: string, header: string | null, secret: string) {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=") as [string, string]));
  const t = header.split(",").find((p) => p.startsWith("t="))?.slice(2);
  const sigs = header.split(",").filter((p) => p.startsWith("v1=")).map((p) => p.slice(3));
  void parts;
  if (!t || !sigs.length || Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const expected = crypto.createHmac("sha256", secret).update(`${t}.${raw}`).digest("hex");
  return sigs.some((s) => s.length === expected.length && crypto.timingSafeEqual(Buffer.from(s), Buffer.from(expected)));
}

export const planFromAmount = (cents?: number | null) => PLANS.find((p) => p.price * 100 === cents);

export async function activatePlan(userId: string, planId: string, extra: Record<string, unknown> = {}) {
  const plan = PLANS.find((p) => p.id === planId); if (!plan) throw new Error("unknown plan");
  const now = new Date(); const end = new Date(now.getTime() + 31 * 86400_000);
  const { error } = await supabaseAdmin().from("subscriptions").upsert({
    user_id: userId, plan: plan.id, status: "active", credits_total: plan.credits, credits_used: 0,
    period_start: now.toISOString(), period_end: end.toISOString(), updated_at: now.toISOString(), ...extra,
  });
  if (error) throw error;
  await supabaseAdmin().from("notifications").insert({ user_id: userId, title: `${plan.name} plan active`, body: `${plan.credits.toLocaleString()} credits are ready to use.` });
}
