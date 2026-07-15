# Cognexa — Website (Next.js)

Marketing site for **Cognexa AI Business Solutions**, rebuilt as a Next.js 15 (App
Router, TypeScript) application with a raw WebGL2 hero orb, Tailwind CSS v4, and a
Nodemailer contact route. Designed to run as a Node process on Hostinger via Passenger.

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router, TypeScript) |
| Styling | Tailwind CSS v4 (`@theme` tokens in `app/globals.css`) |
| Hero animation | Raw WebGL2 + GLSL fragment shader (`components/HeroOrb.tsx`) — no Three.js |
| Contact form | Route Handler `app/api/contact/route.ts` + Nodemailer (Hostinger SMTP), Formspree fallback |
| Fonts | `next/font` (self-hosted Geist + DM Sans — no external requests) |
| Deploy | Hostinger Node.js app (Passenger), `output: 'standalone'` |

## Local development

```bash
npm install
cp .env.example .env         # fill SMTP_PASS (or FORMSPREE_ID) to enable email
npm run dev                  # http://localhost:3000
```

## Production build (local check)

```bash
npm run build                # includes postbuild that stages static + public into standalone
npm start                    # node server.js — serves on PORT (default 3000)
```

## Deploy to Hostinger (Node.js app / Passenger)

1. hPanel → **Advanced → Node.js** → create app. Node **20**, application URL `cognexa.co.za`,
   application root = this repo folder under the domain.
2. Startup file = `server.js`.
3. Set the environment variables from `.env.example` in the Node.js app UI (SMTP + CONTACT_TO).
4. Run **npm install**, then **npm run build** (hPanel "Run NPM install" / SSH terminal).
5. **Restart** the app. Passenger proxies the domain to the Node process.

### Static-export fallback (if the Node app is fiddly)

Switch `next.config.ts` to `output: 'export'`, run `next build`, upload `out/` to
`public_html`. Fully static. The `/api/contact` route won't run — set `FORMSPREE_ID`
and the form falls back to Formspree automatically.

## Environment variables

See `.env.example`. All mail credentials are read server-side only in the Route Handler.

## Structure

```
app/            layout, page, globals.css, api/contact, terms, privacy, sitemap, robots
components/     Nav, Hero, HeroOrb, TrustedBy, Tailored, Solutions, Features,
                Services, Stats, Testimonials, FAQ, FinalCTA, Footer + primitives
lib/            content.ts (verbatim copy), shaders/orb.frag.glsl
public/         logos, favicon, og image, product/avatar imagery
```
