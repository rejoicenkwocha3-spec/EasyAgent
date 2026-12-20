import "server-only";
import { z } from "zod";
import { supabaseAdmin } from "@/lib/supabase/server";
import { generate, baseSystem, AiError } from "@/lib/ai";
import { getSub, remaining, spend } from "@/lib/credits";

const out = z.object({ title: z.string().min(1).max(160), summary: z.string().min(1).max(600), draft: z.string().min(1).max(6000) });
const schema = { type: "OBJECT", properties: { title: { type: "STRING" }, summary: { type: "STRING" }, draft: { type: "STRING" } }, required: ["title", "summary", "draft"] };

export async function runRoutine(userId: string, routineId: string) {
  const db = supabaseAdmin();
  const { data: r } = await db.from("routines").select("*").eq("id", routineId).eq("user_id", userId).single();
  if (!r) throw new AiError("Routine not found", 404);
  if (remaining(await getSub(userId)) < 5) throw new AiError("You're out of credits. Upgrade or wait for your credits to reset.", 402);
  const { data: agent } = r.agent_id ? await db.from("agents").select("name,instructions,approval_required").eq("id", r.agent_id).maybeSingle() : { data: null };
  const { data: mem } = await db.from("memories").select("content").eq("user_id", userId).order("created_at", { ascending: false }).limit(30);
  const ai = await generate({
    system: baseSystem(agent, (mem || []).map((m) => m.content)) + "\nReturn JSON with: title (short), summary (one or two sentences on what you did), draft (the full work product, ready for review).",
    turns: [{ role: "user", text: r.prompt }], schema, maxTokens: 2000,
  });
  const parsed = out.safeParse(JSON.parse(ai.text));
  if (!parsed.success) throw new AiError("The AI returned an unexpected format. Try again.");
  const left = await spend(userId, ai.credits, "routine", { routine: r.id });
  if (left < 0) throw new AiError("You're out of credits.", 402);
  const { data: run } = await db.from("runs").insert({ user_id: userId, routine_id: r.id, status: "done", credits: ai.credits, ...parsed.data, output: parsed.data.draft }).select("id").single();
  const needsApproval = agent ? agent.approval_required : true;
  if (needsApproval && run) await db.from("approvals").insert({ user_id: userId, run_id: run.id, title: parsed.data.title, content: parsed.data.draft });
  await db.from("notifications").insert({ user_id: userId, title: needsApproval ? `Ready for your OK: ${parsed.data.title}` : `Done: ${parsed.data.title}`, body: parsed.data.summary });
  await db.from("routines").update({ last_run_at: new Date().toISOString() }).eq("id", r.id);
  return { runId: run?.id, ...parsed.data, credits: ai.credits, approval: needsApproval };
}
