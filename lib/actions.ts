"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireUser } from "@/lib/supabase/server";
import { ROLES } from "@/lib/content";

async function me() { const { sb, user } = await requireUser(); if (!user) redirect("/login"); return { sb, user }; }
const text = (n: number) => z.string().trim().min(1).max(n);

export async function createAgent(fd: FormData) {
  const { sb, user } = await me();
  const role = ROLES.find((r) => r.slug === fd.get("role"));
  const name = text(80).safeParse(fd.get("name") || role?.title);
  if (!name.success) return;
  const instructions = z.string().max(4000).parse(fd.get("instructions") || (role ? `${role.summary}\n${role.responsibilities.join("\n")}` : ""));
  await sb.from("agents").insert({ user_id: user.id, name: name.data, role_slug: role?.slug ?? null, instructions, approval_required: fd.get("approval") !== "off" });
  revalidatePath("/app/agents");
}
export async function deleteAgent(fd: FormData) {
  const { sb } = await me(); await sb.from("agents").delete().eq("id", String(fd.get("id"))); revalidatePath("/app/agents");
}
export async function toggleApproval(fd: FormData) {
  const { sb } = await me(); const id = String(fd.get("id")); const on = fd.get("on") === "true";
  await sb.from("agents").update({ approval_required: !on }).eq("id", id); revalidatePath("/app/agents");
}
export async function createRoutine(fd: FormData) {
  const { sb, user } = await me();
  const name = text(100).safeParse(fd.get("name")); const prompt = text(3000).safeParse(fd.get("prompt"));
  const schedule = z.enum(["manual", "daily", "weekly", "monthly"]).safeParse(fd.get("schedule"));
  if (!name.success || !prompt.success || !schedule.success) return;
  const agent = String(fd.get("agent") || "");
  await sb.from("routines").insert({ user_id: user.id, name: name.data, prompt: prompt.data, schedule: schedule.data, agent_id: agent || null });
  revalidatePath("/app/routines");
}
export async function deleteRoutine(fd: FormData) { const { sb } = await me(); await sb.from("routines").delete().eq("id", String(fd.get("id"))); revalidatePath("/app/routines"); }
export async function toggleRoutine(fd: FormData) { const { sb } = await me(); await sb.from("routines").update({ enabled: fd.get("on") !== "true" }).eq("id", String(fd.get("id"))); revalidatePath("/app/routines"); }

export async function decide(fd: FormData) {
  const { sb } = await me(); const status = fd.get("status") === "approved" ? "approved" : "rejected";
  await sb.from("approvals").update({ status, decided_at: new Date().toISOString() }).eq("id", String(fd.get("id"))).eq("status", "pending");
  revalidatePath("/app/approvals"); revalidatePath("/app");
}
export async function addMemory(fd: FormData) {
  const { sb, user } = await me(); const c = text(500).safeParse(fd.get("content")); if (!c.success) return;
  await sb.from("memories").insert({ user_id: user.id, content: c.data }); revalidatePath("/app/memory");
}
export async function deleteMemory(fd: FormData) { const { sb } = await me(); await sb.from("memories").delete().eq("id", String(fd.get("id"))); revalidatePath("/app/memory"); }
export async function requestIntegration(fd: FormData) {
  const { sb, user } = await me(); const p = text(60).safeParse(fd.get("provider")); if (!p.success) return;
  await sb.from("integration_requests").upsert({ user_id: user.id, provider: p.data }, { onConflict: "user_id,provider" }); revalidatePath("/app/integrations");
}
export async function markAllRead() { const { sb, user } = await me(); await sb.from("notifications").update({ read: true }).eq("user_id", user.id); revalidatePath("/app/notifications"); revalidatePath("/app"); }
export async function updateProfile(fd: FormData) {
  const { sb, user } = await me();
  await sb.from("profiles").update({ full_name: String(fd.get("name") || "").slice(0, 120), company: String(fd.get("company") || "").slice(0, 160) }).eq("id", user.id); revalidatePath("/app/settings");
}
export async function signOut() { const { sb } = await me(); await sb.auth.signOut(); redirect("/"); }
