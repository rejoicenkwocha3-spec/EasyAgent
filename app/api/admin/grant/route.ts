import { NextResponse } from "next/server";
import { z } from "zod";
import { requireUser, supabaseAdmin } from "@/lib/supabase/server";
import { activatePlan } from "@/lib/stripe";

const isAdmin = (email?: string | null) => !!email && (process.env.ADMIN_EMAILS || "").toLowerCase().split(",").map((s) => s.trim()).includes(email.toLowerCase());

/** Trusted manual process: an admin confirms a payment in Stripe, then grants the plan here. */
export async function POST(req: Request) {
  const { user } = await requireUser();
  if (!user || !isAdmin(user.email)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const p = z.object({ email: z.string().email(), plan: z.enum(["starter", "growth", "pro"]) }).safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  const { data: target } = await supabaseAdmin().from("profiles").select("id").ilike("email", p.data.email).maybeSingle();
  if (!target) return NextResponse.json({ error: "No user with that email" }, { status: 404 });
  await activatePlan(target.id, p.data.plan);
  return NextResponse.json({ ok: true });
}
