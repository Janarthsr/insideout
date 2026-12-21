import { ORIGIN } from "./_lib.js";
export default async function handler(_req, res) {
  try {
    const r = await fetch(`${ORIGIN}/api/v1/videos/models`);
    const j = await r.json();
    res.setHeader("Cache-Control", "s-maxage=3600");
    res.json(j.data ?? j);
  } catch (e) { res.status(500).json({ error: e.message }); }
}
