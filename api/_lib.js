import { createClient } from "@supabase/supabase-js";

export const KEY = process.env.OPENROUTER_API_KEY;
export const ORIGIN = process.env.OPENROUTER_API_ORIGIN || "https://openrouter.ai";
export const authHeader = { Authorization: `Bearer ${KEY}` };
export const abs = (u) => (u.startsWith("http") ? u : ORIGIN + u);
export const safeUrl = (u) => u.startsWith(`${ORIGIN}/api/v1/videos/`);

export const admin = () =>
  createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });

// returns the signed-in user, or sends 401 and returns null
export async function requireUser(req, res) {
  const token = (req.headers.authorization || "").replace("Bearer ", "");
  if (!token) { res.status(401).json({ error: "Sign in first" }); return null; }
  const { data, error } = await admin().auth.getUser(token);
  if (error || !data.user) { res.status(401).json({ error: "Session expired, sign in again" }); return null; }
  return data.user;
}
