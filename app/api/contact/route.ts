import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase/server";

const schema = z.object({ kind: z.string().max(40).default("contact"), name: z.string().max(120).optional(), email: z.string().email().max(200), company: z.string().max(160).optional(), message: z.string().max(4000).optional() });
const hits = new Map<string, number[]>();

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || "anon";
  const now = Date.now(); const recent = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  if (recent.length >= 5) return NextResponse.json({ error: "Too many requests. Try again shortly." }, { status: 429 });
  hits.set(ip, [...recent, now]);
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please check your details and try again." }, { status: 400 });
  try {
    const { error } = await supabaseAdmin().from("contact_messages").insert(parsed.data);
    if (error) throw error;
  } catch (e) {
    console.error("contact insert failed", e);
    return NextResponse.json({ error: "We couldn't save your message right now. Please email support@easyagent.ai." }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
