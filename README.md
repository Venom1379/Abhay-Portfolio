# Abhay Patel — Developer Portfolio

Personal developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **GSAP (ScrollTrigger)**, and **Lenis**.

## Features

- **Curtain-Scroll Experience:** Pinned `100vh` sections on desktop (`>= 1024px`) with scale/dim transitions, dot navigation, and keyboard controls (`ArrowUp`/`ArrowDown`, `PageUp`/`PageDown`).
- **Responsive & Accessible:** Normal scrolling on `< 1024px`, `prefers-reduced-motion` support, focus-trapped full-screen project archive overlay, and visible focus states.
- **Centralized Content:** All copy, skills, 17 projects, experience, and contact details live in `data/content.ts`.
- **Working Contact API:** `POST /api/contact` with validation, honeypot protection, rate limiting, and optional Resend email delivery.

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

See `.env.example`:

- `RESEND_API_KEY` (optional): Enables live email delivery via Resend in `/api/contact`. Without it, submissions are logged to the server console and return success.
- `CONTACT_FROM_EMAIL` / `CONTACT_TO_EMAIL`: Sender and recipient addresses for Resend.
- `NEXT_PUBLIC_SITE_URL`: Canonical URL used in Open Graph metadata, `sitemap.xml`, and `robots.txt`.

## Deploy on Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new).
3. Add `RESEND_API_KEY` and `NEXT_PUBLIC_SITE_URL` in Project Settings -> Environment Variables.
4. Click **Deploy**.
