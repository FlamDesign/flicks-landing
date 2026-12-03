# Flicks landing page

The marketing page for Flicks (flicks.flamapp.ai). React + Vite + Tailwind v4.

- `src/landing/`: the page. `data.ts` holds all copy and the list of Flicks, `flick.tsx` the stills player (instant cut, switches by itself every two seconds until tapped), `app.tsx` the sections, `landing.css` the page's own styles.
- `src/components/ui/` and `src/app-tokens.css`: the Flicks app's form components and tokens, copied unchanged from Flicks-prototype so the form matches the app. Update them by copying again, never by editing here.
- `public/img/`: stills standing in for the Flicks until the videos are made. `public/logos/`: brand and platform logos.

Not wired yet: the buttons (they will go to the app's sign-up page) and the contact form's backend (a valid form only shows the confirmation).

```bash
npm install
npm run dev
npm run build
```

## Deploy

Every push to `main` deploys to Cloudflare Pages project `flicks-landing` (https://flicks-landing.pages.dev) through `.github/workflows/cf-pages.yml`. It needs the repository secrets `CLOUDFLARE_API_TOKEN` (with Cloudflare Pages: Edit) and `CLOUDFLARE_ACCOUNT_ID`.
