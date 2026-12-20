import { NextResponse } from "next/server";
import { verifyStripe, planFromAmount, activatePlan } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabase/server";

export const runtime = "nodejs";
/** Configure in Stripe: endpoint https://YOUR-DOMAIN/api/stripe/webhook, events checkout.session.completed, invoice.paid, customer.subscription.deleted. */
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "Webhook not configured" }, { status: 503 });
  const raw = await req.text();
  if (!verifyStripe(raw, req.headers.get("stripe-signature"), secret)) return NextResponse.json({ error: "Bad signature" }, { status: 400 });
  const event = JSON.parse(raw); const obj = event.data?.object ?? {}; const db = supabaseAdmin();
  try {
    const { data: seen } = await db.from("subscriptions").select("user_id").eq("last_event_id", event.id).maybeSingle();
    if (seen) return NextResponse.json({ received: true, duplicate: true });

    if (event.type === "checkout.session.completed" && obj.payment_status === "paid") {
      let uid: string | undefined = obj.client_reference_id || undefined;
      const email: string | undefined = obj.customer_details?.email || obj.customer_email;
      if (!uid && email) uid = (await db.from("profiles").select("id").ilike("email", email).maybeSingle()).data?.id;
      const plan = planFromAmount(obj.amount_total);
      if (!uid || !plan) { console.warn("stripe: unmatched checkout", event.id, !!uid, obj.amount_total); return NextResponse.json({ received: true, matched: false }); }
      await activatePlan(uid, plan.id, { stripe_customer_id: obj.customer ?? null, stripe_subscription_id: obj.subscription ?? null, last_event_id: event.id });
    } else if (event.type === "invoice.paid" && obj.billing_reason === "subscription_cycle") {
      const { data: s } = await db.from("subscriptions").select("user_id,plan").eq("stripe_customer_id", obj.customer).maybeSingle();
      if (s && s.plan !== "free") await activatePlan(s.user_id, s.plan, { stripe_customer_id: obj.customer, last_event_id: event.id });
    } else if (event.type === "customer.subscription.deleted") {
      await db.from("subscriptions").update({ plan: "free", status: "canceled", credits_total: 0, last_event_id: event.id }).eq("stripe_customer_id", obj.customer);
    }
    return NextResponse.json({ received: true });
  } catch (e) { console.error("stripe webhook failed", e); return NextResponse.json({ error: "Handler failed" }, { status: 500 }); }
}
