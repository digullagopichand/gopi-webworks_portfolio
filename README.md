# GOPI WEBWORKS

Freelance web development portfolio and conversion-focused business website for **GOPI WEBWORKS**, founded by **Gopichand Digulla** (Kandlakoya, Medchal, Hyderabad, Telangana, India).

## Tech Stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Framer Motion (`framer-motion`)
- Lucide React (`lucide-react`)

## Local Development

```bash
npm install
npm run dev
```

## Type Check & Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

## Editing Content

All editable business details are centralized under `src/data/`:

- `src/data/siteConfig.ts` — Brand name, phone numbers, WhatsApp link helper, Instagram/GitHub links, location, images, and navigation links.
- `src/data/projects.ts` — Featured demo projects, design concepts, live demo URLs, screenshots, filter categories, and modal details.
- `src/data/categories.ts` — Business categories marquee/grid and the interactive business preview tabs.
- `src/data/services.ts` — Services list, 6-step process timeline, Why Choose bento items, and grouped tech stack.
- `src/data/pricing.ts` — Packages (Basic, Business Plus, Advanced) and disclaimer note.
- `src/data/faq.ts` — FAQ questions and answers.

## Contact Form Behavior

This is a frontend-only portfolio with no backend server. Submitting the enquiry form validates inputs and generates a formatted WhatsApp message (`https://wa.me/919573588750?text=...`) that opens in a new tab.

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the detected Vite framework preset (`npm run build`, output directory `dist`).
4. Deploy — `vercel.json` is included for clean routing.
