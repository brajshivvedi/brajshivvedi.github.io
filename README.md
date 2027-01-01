# Liquid-Glass Reveal Portfolio — Braj Bhushan Shivvedi

A full-screen liquid-glass hero followed by a complete resume portfolio, built
with Next.js (App Router), React, TypeScript, and Tailwind CSS. The hero reveals
a pixel-aligned liquid-glass anatomical portrait through a soft circular
cursor/touch mask; the sections below cover about, services, selected work,
experience & education, technical stack, certifications, and contact.

## Sections

| Section | Anchor | Content |
|---|---|---|
| Hero | `#top` | Liquid-glass reveal portrait, headline, intro, navigation |
| About | `#about` | Summary, location, focus, email/phone, outcome stats |
| Services | `#services` | Six service areas |
| Selected work | `#work` | Four featured projects with stack and bullets |
| Experience & education | `#experience` | Two roles and two degrees |
| Technical stack | `#stack` | Languages, frameworks & AI, data & BI, cloud/devops tools |
| Certifications & languages | `#certifications` | Five credentials and two languages |
| Contact | `#contact` | Email, phone, location, availability |

## Run

```bash
npm install
npm run dev
```

On Windows PowerShell, if `npm` is blocked by the execution policy, use
`npm.cmd run dev` instead.

The site is a static export (`output: "export"`), so builds land in `out/`.

Local checks and preview:

```bash
npm run typecheck
npm run build
npm run preview      # serves out/ at http://localhost:3000
```

## Deploy to GitHub Pages (`brajshivvedi.github.io`)

1. Create a public GitHub repo named exactly **`brajshivvedi.github.io`** (no README/gitignore).
2. Push this folder's `main` branch to it:

   ```bash
   git remote add origin https://github.com/brajshivvedi/brajshivvedi.github.io.git
   git push -u origin main
   ```

3. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
   The workflow in `.github/workflows/deploy.yml` builds `out/` and deploys it on every
   push to `main`. The site goes live at `https://brajshivvedi.github.io`.

## Images

The four paired hero images live in `public/images/` and are already in place:

- `public/images/Base_image_desktop.png` (16:9, 2000×1125)
- `public/images/Reveal_image_desktop.png` (same size, pixel-aligned)
- `public/images/Base_image_mobile.png` (9:16, 1125×2000)
- `public/images/Reveal_image_mobile.png` (same size, pixel-aligned)

Ready-to-paste generation prompts are in `prompts/`. Original received files
and the watermark-cleaned sources are kept in `references/` (local working
files, ignored by git).

## Customise

All copy and contact details come from `lib/profile.ts`:

- `profile` — name, monogram, headline, role, intro, tagline, links, nav
- `about`, `services`, `work`, `experience`, `stack`, `recognition`, `contact`
  — the homepage sections

## Structure

- `app/layout.tsx` — fonts (Albert Sans + Fragment Mono), metadata
- `app/page.tsx` — hero + editorial sections
- `app/globals.css` — hero layers/mask, section design system, responsive
  rules, motion and reduced-motion handling
- `components/glass-hero.tsx` — client hero with pointer/touch reveal
- `components/site-sections.tsx` — server-rendered portfolio sections
- `lib/profile.ts` — resume content and links (single source of truth)
- `public/images/` — the four paired hero images
