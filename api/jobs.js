import { ORIGIN, authHeader, abs, safeUrl, admin, requireUser } from "./_lib.js";

const signed = async (sb, path) =>
  (await sb.storage.from("videos").createSignedUrl(path, 3600)).data?.signedUrl;

export default async function handler(req, res) {
  const user = await requireUser(req, res); if (!user) return;
  const sb = admin();
  try {
    const id = req.query.id;

    // no id: gallery of this user's clips
    if (!id) {
      const { data } = await sb.from("jobs").select("id,prompt,status,video_path,created_at")
        .eq("user_id", user.id).eq("status", "completed").order("created_at", { ascending: false }).limit(24);
      const out = await Promise.all((data || []).map(async (j) => ({ ...j, url: await signed(sb, j.video_path) })));
      return res.json(out);
    }

    const { data: job } = await sb.from("jobs").select("*").eq("id", id).eq("user_id", user.id).single();
    if (!job) return res.status(404).json({ error: "Job not found" });
    if (job.status === "completed") return res.json({ status: "completed", url: await signed(sb, job.video_path) });
    if (["failed", "cancelled", "expired"].includes(job.status)) return res.json({ status: job.status, error: job.error });

    const pollUrl = abs(job.polling_url);
    if (!safeUrl(pollUrl)) return res.status(400).json({ error: "bad url" });
    const r = await fetch(pollUrl, { headers: authHeader, redirect: "error" });
    const j = await r.json();
    if (!r.ok) return res.status(r.status).json({ error: j.error?.message ?? "poll failed" });

    if (j.status === "completed") {
      const link = abs(j.unsigned_urls?.[0] ?? "");
      if (!safeUrl(link)) return res.status(500).json({ error: "No video URL returned" });
      const v = await fetch(link, { headers: authHeader, redirect: "error" });
      if (!v.ok) return res.status(502).json({ error: "Could not download video" });
      const path = `${user.id}/${id}.mp4`;
      const up = await sb.storage.from("videos").upload(path, Buffer.from(await v.arrayBuffer()), { contentType: "video/mp4", upsert: true });
      if (up.error) return res.status(500).json({ error: up.error.message });
      await sb.from("jobs").update({ status: "completed", video_path: path }).eq("id", id);
      return res.json({ status: "completed", url: await signed(sb, path) });
    }
    if (["failed", "cancelled", "expired"].includes(j.status)) {
      await sb.from("jobs").update({ status: j.status, error: j.error ?? null }).eq("id", id);
      return res.json({ status: j.status, error: j.error });
    }
    res.json({ status: j.status, progress: j.progress });
  } catch (e) { res.status(500).json({ error: e.message }); }
}
