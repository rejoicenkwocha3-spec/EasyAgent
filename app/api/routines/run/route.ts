import { NextResponse } from "next/server";
import { z } from "zod";
import { requireUser } from "@/lib/supabase/server";
import { runRoutine } from "@/lib/routines";
import { AiError } from "@/lib/ai";
export const maxDuration = 60;
export async function POST(req: Request) {
  const { user } = await requireUser();
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const p = z.object({ routineId: z.string().uuid() }).safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  try { return NextResponse.json(await runRoutine(user.id, p.data.routineId)); }
  catch (e) { if (e instanceof AiError) return NextResponse.json({ error: e.message }, { status: e.status }); console.error(e); return NextResponse.json({ error: "Run failed. Please try again." }, { status: 500 }); }
}
