# CV Match AI — Stage 0: Project Setup

This is the very first version of the app. All it does right now is show a
styled landing page. That's the whole point of this stage — prove the
foundation works before we build any real features on top of it.

Follow these steps in order. Don't skip ahead.

---

## What you'll need first

1. **Node.js** installed on your computer (version 18 or higher).
   - Check by opening a terminal and typing: `node -v`
   - If it's not installed, download it from https://nodejs.org (choose the
     "LTS" version).
2. **VS Code** (or any code editor) — https://code.visualstudio.com
3. **A GitHub account** — https://github.com (free). We'll use this to store
   the code and connect it to Vercel for deployment.

---

## Step 1 — Install the project dependencies

1. Unzip this project folder somewhere on your computer.
2. Open a terminal **inside that folder**.
3. Run:
   ```
   npm install
   ```
   This downloads all the libraries the project needs (Next.js, React,
   Tailwind, Supabase). It'll take a minute or two.

---

## Step 2 — Create your Supabase project

Supabase is where our database, user accounts, and file storage will live.

1. Go to https://supabase.com and sign up (free tier is fine).
2. Click **New Project**.
3. Give it a name (e.g. "cv-match-ai"), set a database password (save this
   somewhere safe), and choose a region close to you.
4. Wait ~2 minutes for it to finish setting up.
5. Once it's ready, go to **Settings → API** in the left sidebar.
6. You'll see two values we need:
   - **Project URL**
   - **anon public** key (a long string)

Keep this tab open — you'll copy these into the project in Step 3.

---

## Step 3 — Add your environment variables

1. In the project folder, make a copy of `.env.example` and rename the copy
   to `.env.local`.
2. Open `.env.local` and paste in the values from Supabase:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   ```
3. Leave `ANTHROPIC_API_KEY` blank for now — we'll use it in a later stage.
4. Save the file.

**Important:** `.env.local` is already set up to be ignored by git, so it
will never accidentally get uploaded to GitHub. Never share this file or
paste its contents anywhere public.

---

## Step 4 — Run it locally

In your terminal, still inside the project folder:

```
npm run dev
```

Then open your browser to **http://localhost:3000**

You should see the CV Match AI landing page with the message:
> "Stage 0 — project setup complete"

**If you see that page, Stage 0 is working. Stop here and tell me — don't
move on to Stage 1 until this is confirmed working for you.**

---

## Step 5 — Put it on GitHub (so we can deploy it)

1. Create a new empty repository on GitHub (no README, no .gitignore — we
   already have one).
2. In your terminal, inside the project folder:
   ```
   git init
   git add .
   git commit -m "Stage 0: project setup"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
   git push -u origin main
   ```

---

## Step 6 — Deploy to Vercel (optional at this stage, but easy to do now)

1. Go to https://vercel.com and sign up using your GitHub account.
2. Click **Add New → Project**, and select the repository you just pushed.
3. Vercel will detect it's a Next.js project automatically.
4. Before deploying, add your environment variables (same ones from
   `.env.local`) under **Environment Variables** in the Vercel project
   settings.
5. Click **Deploy**. In about a minute you'll have a live URL like
   `cv-match-ai.vercel.app`.

---

## What's next

Once you've confirmed Step 4 works (and Step 6 if you want it deployed
early), tell me and we'll move to **Stage 1: authentication** — real sign-up
and login, so the "Get started" button actually does something.
