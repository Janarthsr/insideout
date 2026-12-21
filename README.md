# Insideout on Vercel + Supabase

## 1. Supabase
- New project. SQL Editor -> paste `supabase/schema.sql` -> Run.
- Settings > API: copy Project URL, anon key, service_role key.
- Authentication > URL Configuration: set Site URL to your Vercel URL (add http://localhost:3000 to Redirect URLs for local testing).

## 2. Vercel
- Push this folder to GitHub (`.env` is gitignored).
- vercel.com > Add New > Project > import repo.
- Environment Variables: OPENROUTER_API_KEY, SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, PROMPT_MODEL.
- Deploy.

## Local test
npm i -g vercel && npm install && cp .env.example .env && vercel dev
