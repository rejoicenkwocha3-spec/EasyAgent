import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/server";
import { runRoutine } from "@/lib/routines";
export const maxDuration = 300;

const GAP: Record<string, number> = { daily: 23, weekly: 24 * 6.9, monthly: 24 * 27.9 }; // hours
/** Call from a Hostinger cron job: curl -H "Authorization: Bearer $CRON_SECRET" https://your-domain/api/cron/routines  (hourly) */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const db = supabaseAdmin();
  const { data } = await db.from("routines").select("id,user_id,schedule,last_run_at").eq("enabled", true).neq("schedule", "manual").limit(200);
  const due = (data || []).filter((r) => !r.last_run_at || Date.now() - new Date(r.last_run_at).getTime() > GAP[r.schedule] * 3600_000);
  const results = [];
  for (const r of due) { try { await runRoutine(r.user_id, r.id); results.push({ id: r.id, ok: true }); } catch (e) { results.push({ id: r.id, ok: false, error: e instanceof Error ? e.message : "error" }); } }
  return NextResponse.json({ checked: data?.length ?? 0, ran: results });
}
