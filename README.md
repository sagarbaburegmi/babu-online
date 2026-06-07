# Babu Online

A premium, casino-inspired private messaging landing page for a `.online` domain. This is not a gambling website and includes no betting, deposits, withdrawals, games, bonuses, sweepstakes, wagering, or gambling functionality.

## Install

```bash
npm install
```

## Run Locally

```bash
npm run dev
```

Open `http://localhost:3000`.

## tawk.to Setup

1. Create a free account at `https://www.tawk.to/`.
2. Add your website as a property.
3. In the tawk.to dashboard, open the property settings and copy the embed script.
4. In the script URL, use the values from `https://embed.tawk.to/{PROPERTY_ID}/{WIDGET_ID}`.
5. Create `.env.local` in the project root:

```bash
NEXT_PUBLIC_TAWK_PROPERTY_ID=your_property_id
NEXT_PUBLIC_TAWK_WIDGET_ID=default
```

If `NEXT_PUBLIC_TAWK_PROPERTY_ID` is missing, the site still loads. In development, it logs a warning so you know the widget is not active yet.

## Deployment To Vercel

1. Push this project to a GitHub, GitLab, or Bitbucket repository.
2. In Vercel, choose **Add New Project** and import the repository.
3. Keep the framework preset as **Next.js**.
4. Add these Environment Variables in Vercel Project Settings:

```bash
NEXT_PUBLIC_TAWK_PROPERTY_ID=your_property_id
NEXT_PUBLIC_TAWK_WIDGET_ID=default
```

5. Deploy. Vercel will run `npm install` and `npm run build` automatically.

## Connect A Custom `.online` Domain

1. Open the project in Vercel.
2. Go to **Settings > Domains**.
3. Add your `.online` domain.
4. Follow Vercel's DNS instructions. Most domains use either Vercel nameservers or an `A` record plus `CNAME`.
5. Wait for DNS verification and SSL provisioning to complete.

## Edit The Brand

- Brand name, tagline, email, description, and URL: `src/config/site.ts`
- Main page sections: `src/components/`
- Colors and global styling: `src/app/globals.css`
- Metadata and favicon link: `src/app/layout.tsx`
- Favicon placeholder: `public/favicon.svg`

## Quality Checks

```bash
npm run lint
npm run build
npx tsc --noEmit
```
