# Oninova website

The React and Vite site for Oninova's services, portfolio, case studies, and intro-call booking.

## Local development

Use Node.js 20.19+ on the 20.x line, or 22.12+.

```sh
npm ci
npm run dev
```

Vite prints the local preview URL. To use the address at port 5174, run `npm run dev -- --port 5174`.

## Checks and production build

```sh
npm run lint
npm run build
npm run preview
```

The build writes to `dist/`. The preview command serves that build locally.

## Deployment

Netlify serves the built site with the route fallback in `public/_redirects`. The intro-call form uses `netlify/functions/schedule.js`. Set `SUPABASE_DATABASE_URL` in the deployment environment to connect call availability and booking to the database. See `.env.example` for the variable format.
