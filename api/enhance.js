import { ORIGIN, authHeader, requireUser } from "./_lib.js";
export default async function handler(req, res) {
  if (!(await requireUser(req, res))) return;
  try {
    const { idea, hasImage } = req.body || {};
    const r = await fetch(`${ORIGIN}/api/v1/chat/completions`, {
      method: "POST",
      headers: { ...authHeader, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.PROMPT_MODEL || "anthropic/claude-sonnet-4.5",
        messages: [
          { role: "system", content:
            "You write prompts for AI video models. Turn the user's rough idea into ONE vivid prompt, 40-70 words: subject, action, camera movement, lighting, mood, style. " +
            (hasImage ? "An image is the first frame, so describe motion starting from it, not a new scene. " : "") +
            "Output only the prompt." },
          { role: "user", content: String(idea || "") },
        ],
      }),
    });
    const j = await r.json();
    if (!r.ok) return res.status(r.status).json({ error: j.error?.message ?? "enhance failed" });
    res.json({ prompt: j.choices[0].message.content.trim() });
  } catch (e) { res.status(500).json({ error: e.message }); }
}
