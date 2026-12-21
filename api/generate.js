import { ORIGIN, authHeader, admin, requireUser } from "./_lib.js";
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const user = await requireUser(req, res); if (!user) return;
  try {
    const { prompt, model, duration, resolution, aspect_ratio, generate_audio, frames = [] } = req.body || {};
    const body = { model, prompt, generate_audio: !!generate_audio };
    if (duration) body.duration = Number(duration);
    if (resolution) body.resolution = resolution;
    if (aspect_ratio) body.aspect_ratio = aspect_ratio;
    if (frames.length) {
      body.frame_images = frames.slice(0, 2).map((url, i) => ({
        type: "image_url", image_url: { url }, frame_type: i === 0 ? "first_frame" : "last_frame",
      }));
    }
    const r = await fetch(`${ORIGIN}/api/v1/videos`, {
      method: "POST", redirect: "error",
      headers: { ...authHeader, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const j = await r.json();
    if (!r.ok) return res.status(r.status).json({ error: j.error?.message ?? JSON.stringify(j) });
    await admin().from("jobs").insert({
      id: j.id, user_id: user.id, prompt, model, status: j.status ?? "pending", polling_url: j.polling_url,
    });
    res.json({ id: j.id, status: j.status });
  } catch (e) { res.status(500).json({ error: e.message }); }
}
