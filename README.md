# Frank's Personal Website

A cosmic-themed personal portfolio — built with Next.js 14, Tailwind CSS, and Framer Motion.

## Getting Started

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
frank-website/
  app/               # Next.js App Router
  components/
    layout/          # Navbar, Footer
    sections/        # Hero, About, Projects, Experience, Contact
    ui/              # Reusable components
    canvas/          # Starfield animation, OrbitLines
  lib/               # Data files & constants
  public/            # Static assets
```

## Customising Content

All content lives in `lib/` — no need to touch component code:

- **`lib/constants.ts`** — your name, email, GitHub, LinkedIn URL, tagline
- **`lib/projects.ts`** — project list with descriptions, tech stacks, links
- **`lib/experience.ts`** — leadership/experience timeline entries

### Adding your photo
Replace the placeholder in `About.tsx` with:
```tsx
import Image from 'next/image';
<Image src="/images/profile.jpg" alt="Frank Liu" fill className="object-cover" />
```

### Setting up the contact form
1. Create a free account at [formspree.io](https://formspree.io)
2. Create a new form and copy your form ID
3. Replace `YOUR_FORM_ID` in `components/sections/Contact.tsx`

### Deploying to Vercel
1. Push this repo to GitHub
2. Connect to [Vercel](https://vercel.com) → import the repo
3. Deploy — Vercel auto-builds on every push to `main`
4. Add your custom domain in Vercel's dashboard

## Tech Stack

- [Next.js 14](https://nextjs.org) — App Router, SSG
- [TypeScript](https://typescriptlang.org) — type safety
- [Tailwind CSS](https://tailwindcss.com) — styling
- [Framer Motion](https://framer.com/motion) — animations
- [Lucide React](https://lucide.dev) — icons
- Custom canvas Starfield + OrbitLines animations

Built with 🚀 — *Exploring the cosmos. Engineering the future.*
