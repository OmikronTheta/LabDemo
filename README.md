# EHR Lab Results Mockup

A Vercel-ready React + Vite proof of concept for displaying common lab panels inside a clean EHR-style UI.

## Included

- Basic Metabolic Panel
- Complete Blood Count
- Thyroid Panel
- Lipid Panel
- Horizontal reference range bars
- Green in-range indicators and red out-of-range indicators
- Previous value markers and trend labels
- Client-side search filter

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy to Vercel

### Option 1: Import from GitHub

1. Push this folder to a GitHub repo.
2. In Vercel, choose **Add New Project**.
3. Import the repo.
4. Vercel should detect Vite automatically.
5. Click **Deploy**.

### Option 2: Vercel CLI

```bash
npm install -g vercel
vercel
```

Then follow the prompts.

## Notes

- This is a frontend-only mockup and does not store or fetch real patient data.
- Tailwind is included locally.
- The `@` alias is preconfigured in `vite.config.js`.
