# Mohamed Tharik A — Personal Portfolio

A minimal, responsive personal portfolio built with **React**, **Vite**, **TypeScript**, and **Tailwind CSS**, grounded strictly in verified GitHub repositories and project documentation.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Bundler:** Vite 6
- **Styling:** Tailwind CSS v4 (dark-first theme with persistent light mode toggle)
- **Icons:** Lucide React
- **Deployment Target:** Vercel (`vercel.json` included)

## Running Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Typechecking & Production Build

```bash
npm run lint
npm run build
npm run preview
```

## Customizing Content & Adding Your Profile Photo

- **Profile Photo:** Place your headshot image in `public/profile.jpg` (or `public/profile.png` / `public/profile.webp`). The [`Hero`](src/components/Hero.tsx) component automatically renders it and falls back cleanly to the `MT` monogram if no file is present.
- **Portfolio Data:** Update profile details, skills, experience, and project entries in [`src/data/portfolio.ts`](src/data/portfolio.ts).
- **SEO & Metadata:** Update `<title>`, Open Graph tags, and JSON-LD structured data in [`index.html`](index.html).

## Deploying to Vercel

1. Push this repository to GitHub (after reviewing your changes).
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, and import the repository.
3. Keep the detected **Vite** preset (`Build Command: npm run build`, `Output Directory: dist`).
4. Click **Deploy**.
