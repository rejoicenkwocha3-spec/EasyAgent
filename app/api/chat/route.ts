import { NextResponse } from "next/server";
import { z } from "zod";
import { requireUser } from "@/lib/supabase/server";
import { generate, baseSystem, AiError } from "@/lib/ai";
import { getSub, remaining, spend } from "@/lib/credits";

const schema = z.object({ message: z.string().trim().min(1).max(4000), conversationId: z.string().uuid().optional(), agentId: z.string().uuid().optional() });
export const maxDuration = 60;

export async function POST(req: Request) {
  const { sb, user } = await requireUser();
  if (!user) return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  const p = schema.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Write a message (max 4,000 characters)." }, { status: 400 });
  const { message, agentId } = p.data;
  try {
    if (remaining(await getSub(user.id, sb)) < 2) return NextResponse.json({ error: "You're out of credits. Upgrade on the billing page." }, { status: 402 });
    let convId = p.data.conversationId;
    if (convId) { const { data } = await sb.from("conversations").select("id").eq("id", convId).maybeSingle(); if (!data) return NextResponse.json({ error: "Conversation not found." }, { status: 404 }); }
    else { const { data, error } = await sb.from("conversations").insert({ user_id: user.id, agent_id: agentId ?? null, title: message.slice(0, 60) }).select("id").single(); if (error) throw error; convId = data.id; }
    const { data: conv } = await sb.from("conversations").select("agent_id").eq("id", convId).single();
    const { data: agent } = conv?.agent_id ? await sb.from("agents").select("name,instructions,approval_required").eq("id", conv.agent_id).maybeSingle() : { data: null };
    const [{ data: mem }, { data: hist }] = await Promise.all([
      sb.from("memories").select("content").order("created_at", { ascending: false }).limit(30),
      sb.from("messages").select("role,content").eq("conversation_id", convId).order("created_at", { ascending: false }).limit(16),
    ]);
    const turns = [...(hist || []).reverse().map((m) => ({ role: (m.role === "user" ? "user" : "model") as "user" | "model", text: m.content })), { role: "user" as const, text: message }];
    const ai = await generate({ system: baseSystem(agent, (mem || []).map((m) => m.content)), turns });
    const left = await spend(user.id, ai.credits, "chat", { conversation: convId });
    if (left < 0) return NextResponse.json({ error: "You're out of credits. Upgrade on the billing page." }, { status: 402 });
    await sb.from("messages").insert([{ conversation_id: convId, user_id: user.id, role: "user", content: message }, { conversation_id: convId, user_id: user.id, role: "assistant", content: ai.text, credits: ai.credits }]);
    return NextResponse.json({ conversationId: convId, reply: ai.text, credits: ai.credits, remaining: left });
  } catch (e) {
    if (e instanceof AiError) return NextResponse.json({ error: e.message }, { status: e.status });
    console.error("chat failed", e); return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
