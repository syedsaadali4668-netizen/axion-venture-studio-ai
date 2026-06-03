# AXION Venture Studio AI

Premium AI startup operating system built with Next.js, Gemini 2.5 Flash, Tailwind CSS, Framer Motion, and a browser local database placeholder.

## Your only setup

Create `.env.local` in the root:

```env
GEMINI_API_KEY=your_gemini_2_5_flash_api_key_here
```

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy on Vercel

Add `GEMINI_API_KEY` in Vercel Project Settings → Environment Variables.

## Note

The login/signup and saved reports use browser localStorage as a database placeholder. This is excellent for a polished demo and portfolio MVP. For production paid users, replace with a real cloud database and secure authentication.
