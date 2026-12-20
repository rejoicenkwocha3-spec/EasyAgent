import "server-only";

const MODEL = process.env.GEMINI_MODEL || "gemini-2.0-flash";
export type Turn = { role: "user" | "model"; text: string };
export class AiError extends Error { constructor(m: string, public status = 502) { super(m); } }

/** ~1 credit per 20 tokens, minimum 2. Deterministic so usage is predictable. */
export const creditsFor = (tokens: number) => Math.max(2, Math.ceil(tokens / 20));

export async function generate(opts: { system: string; turns: Turn[]; schema?: Record<string, unknown>; maxTokens?: number }) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new AiError("AI is not configured. Set GEMINI_API_KEY on the server.", 503);
  const body = {
    systemInstruction: { parts: [{ text: opts.system }] },
    contents: opts.turns.map((t) => ({ role: t.role, parts: [{ text: t.text }] })),
    generationConfig: { maxOutputTokens: opts.maxTokens ?? 1500, temperature: 0.6, ...(opts.schema ? { responseMimeType: "application/json", responseSchema: opts.schema } : {}) },
  };
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
    method: "POST", headers: { "content-type": "application/json", "x-goog-api-key": key }, body: JSON.stringify(body), signal: AbortSignal.timeout(45_000),
  });
  if (!res.ok) { const t = await res.text().catch(() => ""); console.error("gemini error", res.status, t.slice(0, 300)); throw new AiError(res.status === 429 ? "The AI provider is busy. Try again in a moment." : "The AI provider returned an error."); }
  const j = await res.json();
  const text: string = j.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text || "").join("") || "";
  if (!text) throw new AiError("The AI returned an empty response. Try rephrasing.");
  const tokens: number = j.usageMetadata?.totalTokenCount ?? Math.ceil((JSON.stringify(body).length + text.length) / 4);
  return { text, tokens, credits: creditsFor(tokens) };
}

export const baseSystem = (agent: { name: string; instructions: string; approval_required: boolean } | null, memories: string[]) =>
  [
    `You are ${agent?.name || "EasyAgent"}, an AI employee working for the user. Be concise, practical and warm.`,
    agent?.instructions ? `Your job description and rules:\n${agent.instructions}` : "",
    memories.length ? `Things to remember about the user (follow them):\n${memories.map((m) => `- ${m}`).join("\n")}` : "",
    "You cannot send emails, post or change external systems directly. When an external action is needed, prepare the draft and say it needs the user's approval. Never invent facts, data or tool results; if you lack information, say so and ask.",
  ].filter(Boolean).join("\n\n");
