<div align="center">

# Insideout

**Turn an idea and a few images into short AI videos.**

[Live demo](https://insideout-dun.vercel.app) · [Report a bug](../../issues) · [Request a feature](../../issues)

![License](https://img.shields.io/badge/license-MIT-blue)
![Vercel](https://img.shields.io/badge/deployed%20on-Vercel-black)
![Supabase](https://img.shields.io/badge/backend-Supabase-3ecf8e)
![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)
![Good first issues](https://img.shields.io/badge/good%20first%20issues-open-purple)

</div>

<!-- Add a screenshot or a short demo GIF here. Projects with a visual get far more stars and contributors. -->
<!-- ![Insideout demo](demo.gif) -->

## What it does

Describe a shot, optionally add a start frame and an end frame, pick a model, and get a video clip. A one-click prompt writer turns a rough idea into a detailed cinematic prompt.

- **Image to video and text to video**
- **Prompt writer** for subject, action, camera, lighting and mood
- **Live model list** with options that change per model
- **Magic-link login**, no passwords
- **Personal gallery** of saved clips

## Contributors wanted

This is a small, readable codebase: plain HTML and JavaScript plus a few serverless functions. No framework, no build step, so it is a friendly place for a first open-source contribution.

**Pick something:**

- [ ] Download button for finished clips *(good first issue)*
- [ ] Camera-motion presets, such as zoom in, pan left and orbit *(good first issue)*
- [ ] Show the estimated cost before you click Generate *(good first issue)*
- [ ] Delete a clip from the gallery
- [ ] Per-user daily clip limit
- [ ] Prompt templates gallery
- [ ] Better mobile layout
- [ ] Dark/light theme toggle
- [ ] Add another video provider besides OpenRouter
- [ ] Tests for the API routes

Check the [Issues](../../issues) tab for the latest list. If your idea isn't there, open an issue and let's talk.

## How to contribute

1. **Fork** this repo and clone your fork.
2. Create a branch: `git checkout -b feature/my-change`
3. Make your change. Keep it small and focused.
4. Test it locally (see [Run locally](#run-locally)).
5. Commit with a clear message and push your branch.
6. Open a **Pull Request** and describe what changed and why. A screenshot helps for UI changes.

New to open source? Look for the **good first issue** label, and ask questions in the issue. No question is too small.

**Guidelines:** keep PRs small, don't commit secrets or `.env` files, and be kind and respectful in discussions.

## Tech stack

| Layer | Tool |
|---|---|
| Frontend | HTML, CSS, vanilla JavaScript |
| Backend | Vercel serverless functions (Node.js) |
| Auth, database, storage | Supabase |
| Video and prompt models | OpenRouter API |
| Hosting | Vercel |

## How it works

1. The user signs in with a Supabase magic link.
2. Start and end frames upload from the browser to Supabase Storage.
3. `/api/generate` checks the session, then submits a job to the OpenRouter video API and records it in the `jobs` table.
4. The browser polls `/api/jobs`. When the job finishes, the server saves the video to a private bucket and returns a signed URL.

API keys never reach the browser, and Row Level Security keeps each user's jobs private.

## Project structure

```
api/
  _lib.js        auth check and Supabase client
  config.js      public Supabase config for the browser
  models.js      lists available video models
  enhance.js     idea -> cinematic prompt
  generate.js    submits a video job
  jobs.js        polls a job, stores the video, lists the gallery
public/
  index.html     the whole frontend
supabase/
  schema.sql     table, storage buckets and policies
```

## Setup

### 1. Supabase
1. Create a project, open **SQL Editor**, paste `supabase/schema.sql` and run it.
2. Copy the Project URL, publishable (anon) key and secret (service role) key from **Project Settings → API**.
3. Under **Authentication → URL Configuration**, set the Site URL and Redirect URLs to your app URL.

### 2. OpenRouter
Create a key at [openrouter.ai/keys](https://openrouter.ai/keys). Video generation uses credits.

### 3. Deploy to Vercel
Import the repo (preset: **Other**) and add these environment variables:

| Name | Value |
|---|---|
| `OPENROUTER_API_KEY` | your OpenRouter key |
| `SUPABASE_URL` | Supabase Project URL |
| `SUPABASE_ANON_KEY` | publishable (anon) key |
| `SUPABASE_SERVICE_ROLE_KEY` | secret (service role) key |
| `PROMPT_MODEL` | any OpenRouter text model, e.g. `google/gemini-2.5-flash` |

### Run locally

```bash
npm install
cp .env.example .env     # fill in the values
npm i -g vercel
vercel dev
```

Open http://localhost:3000 and add that URL to the Supabase redirect list.

## Cost tips

Clips are billed per second of video. While testing, use a cheaper model, a short length, low resolution, and keep sound off.

## Security

Never commit `.env`. Keep the Supabase secret key and OpenRouter key only in Vercel environment variables. If a key leaks, delete it and create a new one.

## License

MIT. See [LICENSE](LICENSE).

## Author

Built by [Janarth S R](https://github.com/Janarthsr). If you like the project, give it a star.
