# 🎬 Insideout — Ideas Deserve to Move.

\<p align="center">
&#x20; \<strong>Transform imagination into motion with AI.\</strong>
&#x20; \<br/>
&#x20; An intelligent video creation platform that turns text prompts and static images into cinematic video experiences.
&#x20; \<br/>\<br/>
&#x20; \<a href="[https://insideout-dun.vercel.app/](https://insideout-dun.vercel.app/)">🚀 Live Application\</a>
&#x20; \&nbsp; • \&nbsp;
&#x20; \<a href="#features">Features\</a>
&#x20; \&nbsp; • \&nbsp;
&#x20; \<a href="#getting-started">Getting Started\</a>
\</p>

---

## ✨ Overview

**Insideout** is an AI-powered creative platform designed to bridge the gap between imagination and visual storytelling.

What if a simple idea or a single image could become a cinematic video?

Insideout makes that possible by combining AI-powered prompt enhancement, image-to-video generation, and an intuitive creative workspace.

Users can describe a scene, upload reference frames, customize generation settings, and transform their concepts into dynamic visual content.

Whether you're a creator, storyteller, or simply exploring the possibilities of generative AI, Insideout gives your ideas a way to move.

**Imagine it. Describe it. Watch it move.**

---

## 📸 Application Preview

### The Creative Workspace

A streamlined interface designed to make AI video generation simple and intuitive.

\<p align="center">
&#x20; \<img src="assets/interface.webp" width="380" alt="Insideout AI video generation workspace"/>
\</p>

### Secure & Passwordless Authentication

Sign in effortlessly using email-based magic-link authentication powered by Supabase.

\<p align="center">
&#x20; \<img src="assets/SignIN.webp" width="850" alt="Insideout sign-in interface"/>
\</p>

\<p align="center">
&#x20; \<img src="assets/mail.webp" width="850" alt="Supabase email authentication"/>
\</p>

---

## 🚀 Features

| Feature                        | Description                                             |
| ------------------------------ | ------------------------------------------------------- |
| 🎥 Text-to-Video               | Generate videos from creative text descriptions.        |
| 🖼️ Image-to-Video             | Bring static images to life with AI-generated motion.   |
| 🎞️ Start & End Frames         | Use reference frames to guide video generation.         |
| ✨ AI Prompt Enhancement        | Transform simple ideas into detailed cinematic prompts. |
| 🤖 Multiple AI Models          | Choose from available video-generation models.          |
| ⚙️ Custom Generation Settings  | Configure duration, resolution, and aspect ratio.       |
| 🔊 Audio Generation            | Enable audio generation where supported.                |
| 🗂️ Personal Video Gallery     | Revisit previously generated video creations.           |
| 🔐 Passwordless Authentication | Secure email-based login using Supabase.                |

---

## ⚡ How It Works

Insideout follows a simple creative workflow:

**01 — Describe**

Enter your creative idea or upload a reference image.

**02 — Enhance**

Use AI-powered prompt enhancement to develop a more detailed cinematic description.

**03 — Customize**

Select the available AI model, video duration, resolution, aspect ratio, and audio preferences.

**04 — Generate**

Submit your request and let the AI video-generation service process your creation.

**05 — Experience**

Preview your generated video and revisit your previous creations through your personal gallery.

---

## 🏗️ System Architecture

Insideout combines a lightweight frontend, serverless API endpoints, AI services, and cloud infrastructure.

### Technology Stack

| Technology               | Purpose                            |
| ------------------------ | ---------------------------------- |
| HTML5                    | Frontend structure                 |
| CSS3                     | Styling and responsive interface   |
| JavaScript               | Application logic and interactions |
| Supabase                 | Authentication and cloud storage   |
| OpenRouter               | AI prompt enhancement integration  |
| AI Video Generation APIs | Video generation                   |
| Vercel                   | Hosting and serverless deployment  |

### Architecture Flow

```text
          USER
            |
            v
     INSIDEOUT FRONTEND
       HTML / CSS / JS
            |
     +------+------+
     |             |
     v             v
  SUPABASE      VERCEL API
  AUTH &        ENDPOINTS
  STORAGE          |
              +----+-----+
              |          |
              v          v
          AI PROMPT   VIDEO MODEL
          ENHANCEMENT GENERATION
              |          |
              +----+-----+
                   |
                   v
             JOB TRACKING
                   |
                   v
             VIDEO PREVIEW
                   |
                   v
             PERSONAL GALLERY
```

---

## 🛠️ Getting Started

Want to run Insideout locally? Follow these steps.

### Prerequisites

- Node.js and npm
- A Supabase account
- An OpenRouter API key
- Access to a compatible AI video-generation service
- A Vercel account for deployment

### 1. Clone the Repository

```bash
git clone https://github.com/Janarthrs/insideout.git
cd insideout
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Supabase

1. Create a new Supabase project.
2. Open the SQL Editor.
3. Execute the database schema from `supabase/schema.sql`.
4. Configure the `frames` storage bucket.
5. Enable email-based authentication.
6. Configure your application redirect URLs.

### 4. Configure Environment Variables

Create a local `.env` file using `.env.example` as a reference.

```env
OPENROUTER_API_KEY=your_openrouter_api_key

SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

PROMPT_MODEL=your_prompt_model
```

Keep all secret credentials private. Never commit your actual `.env` file to GitHub.

### 5. Run Locally

```bash
npx vercel dev
```

Open the local URL provided by Vercel.

---

## ☁️ Deployment

Insideout is deployed using Vercel with Supabase as its backend infrastructure.

To deploy your own instance:

1. Import the GitHub repository into Vercel.
2. Configure the required environment variables.
3. Verify Supabase authentication and redirect settings.
4. Deploy the application.
5. Test authentication, image uploads, prompt enhancement, and video generation.

---

## 🔮 Future Roadmap

Insideout is continuously evolving. Potential improvements include:

- [ ] Expanded AI video model integrations.
- [ ] Video download and export functionality.
- [ ] Advanced video editing capabilities.
- [ ] Improved generation progress tracking.
- [ ] Enhanced video history and organization.
- [ ] Shareable video creation links.
- [ ] More creative controls and customization options.

---

## 🔐 Security

- Passwordless authentication through Supabase.
- Authenticated API requests using user access tokens.
- Server-side handling of sensitive API credentials.
- Cloud-based storage for uploaded reference frames.
- Environment-based configuration for application secrets.

---

## 🤝 Contributions

Ideas, feedback, and contributions are welcome!

If you're interested in improving Insideout:

1. Fork this repository.
2. Create a new feature branch.
3. Make your changes.
4. Commit and push your updates.
5. Submit a Pull Request.

---

## 👨‍💻 Developer

**Janarth S R**

Building at the intersection of Artificial Intelligence, creative technology, and intuitive user experiences.

---

\<p align="center">   \<strong>INSIDEOUT\</strong>   \<br/>   \<i>From imagination to creation. From stillness to motion.\</i>   \<br/>\<br/>   ⭐ If you find this project interesting, consider starring the repository! \</p>
