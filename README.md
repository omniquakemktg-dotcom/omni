# OmniQuake Marketing - Next.js (App Router) + Tailwind

This project is ready to deploy to **Vercel** (Option A). It includes:
- Next.js App Router, TypeScript, Tailwind
- Local UI components (Button, Card, Input, Textarea, Badge, Accordion) compatible with the code
- Branding + live contact form (FormSubmit -> omniquakemktg@gmail.com)
- Calendly CTA

## Run locally

```bash
npm install
npm run dev
```

Visit http://localhost:3000

## Deploy to Vercel

1. Create a new GitHub repo and push:
```bash
git init
git add -A
git commit -m "Initial OmniQuake site"
gh repo create omniquake --public --source=. --remote=origin --push  # or create via GitHub UI
git push -u origin main
```

2. Go to https://vercel.com → New Project → Import your repo.
3. Keep defaults (Build: `next build`, Output: `.next`) and Deploy.
4. Add your custom domain in Vercel Project → Settings → Domains.

## Email Form (FormSubmit)
First submission to your production domain will send a verification email to **omniquakemktg@gmail.com**. Click the verification link to start receiving leads.

## Logo
Replace `/public/OmniQuake Logo.png` with your logo if needed.

Enjoy!
