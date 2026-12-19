# Changelog

One changelog for the whole project. Each entry is tagged `[web]` or `[api]`.
Folders: `apps/web` (Next.js app) and `apps/api` (NestJS server, coming next).

## 2026-12-19

### [web] Design tokens
- Radius scale by role in `app/globals.css`: `--r-xs` 4px (tags, stamps, license sheet), `--r-sm` 8px (chips, thumbnails, inputs), `--r-md` 14px (secondary buttons, rows, covers), `--r-lg` 22px (cards, glass player), `--r-xl` 32px (big surfaces). Tailwind `rounded-xs…xl` and shadcn follow these tokens. Pill (9999px) is used where it fits by role: primary CTA, round controls, status and toggle tags, language switcher.

### [web] Landing
- Hero tag replaced by a live "right now" line (`LiveNow.tsx`): local time, phase of the day and mood, with a soft pulsing dot. The free/legal message moved under the CTA as microcopy.
- Angular tags for data labels (license badges), dashed license sheet and CC stamp; pills for status and toggles ("Bientôt", "Aperçu", country chips, FR/EN switcher).
- Gratuit et légal rows (`<details>`): title stays white, press shows only the ripple. Footer links (terms, privacy, Jamendo): hover, pressed state, ripple and focus ring.
- Demo section (live mood slider and country chips) and Gratuit et légal section (statement words, drawing rules, license sheet with stamp) added. Landing order: Hero, Demo, Features, Légal, CTA, Footer.

## 2026-12-18

### [web] Landing (`apps/web/src/features/landing`)
- Public landing in French and English: Hero (animated showcase player), Features (bento cards), final CTA, footer.
- Mobile header is Logo + Login only. Language switcher: header on desktop, footer on mobile.
- Texts live in `apps/web/messages/{fr,en}.json` (next-intl, cookie `NEXT_LOCALE`, then `Accept-Language`, default `fr`, no URL prefix).

### [web] Design system
- Dark-first, monochrome neutrals. Brand color `#4169E1` lives in the theme tokens (`--primary`); font is Plus Jakarta Sans everywhere (Geist Mono only for `font-mono`). Icon and logo are unchanged.
- "Hum" (the Zzzz feel): `src/components/hum/HumWaves.tsx` + `src/styles/hum.css` (flowing waves, floating, ±1px vibrato on hover, soft springs). A signature of the whole product.
- Ripple on press: `src/components/ripple/` (`RippleRoot` in the root layout). Every shadcn `Button` ripples; `data-ripple` to add, `data-no-ripple` to opt out.
- Touch behavior like a native app: custom `:hover` only inside `@media (hover: hover)`, `:active` pressed state, no tap highlight, no double-tap zoom.
- `ui/button.tsx` is the standard shadcn button (no custom variants or sizes). Old `xl` size became `lg` + `h-11`; `provider` variant became `outline`.

### [web] App shell, stage 1 (`apps/web/app/dashboard`, `src/components/navigation`)
- Glass header and bottom bar, plain content area with ambient hum, new `Tab` (pill on mobile, full row on desktop), cleaner desktop sidebar content, "+" button in the bottom bar.
- Not restyled yet: mini-player, top header and search, mobile sidebar, and the pages (home, explore, library, search, profile, auth).

### [web] Auth (temporary)
- `src/lib/auth/bypass.ts`: the dashboard guard, the account verification check and the OTP overlay are skipped so the app UI can be worked on without logging in. ON by default; set `NEXT_PUBLIC_AUTH_BYPASS=false` to enforce the old guard again.
- Plan: replace the whole auth layer with Supabase Auth (Google and email); the API only verifies Supabase JWTs.

### [web] Project structure and cleanup
- App folder is at `apps/web/app`, everything else under `apps/web/src`.
- Removed unused shadcn modules (accordion, alert, badge, breadcrumb, carousel, chart, checkbox, collapsible, context-menu, hover-card, menubar, navigation-menu, pagination, resizable, scroll-area, sidebar, switch, table, tabs, textarea, toggle, toggle-group, tooltip) and the dependencies only they used. Re-add with `npx shadcn@latest add <name>`.
- Bundled commercial mp3 files were removed from `public/audio` (not legal to distribute). `app/api/song/route.ts` still lists them as mock data until the Jamendo backend replaces it.

## To do
- [web] Legal pages: `/legal/conditions`, `/legal/confidentialite` (linked from the footer).
- [web] Restyle mini-player, header/search, mobile sidebar, then the pages. Clean the `!` overrides page by page.
- [web] Unused dependencies left for you to decide: `chart.js`, `react-chartjs-2`, `react-audio-player`, `react-share`.
- [web] ESLint config fails with eslint-config-next 16 (flat config); check `eslint.config.mjs`.
- [api] Supabase JWT guard, `profiles` table (Prisma), Jamendo `MusicProvider` with cache. Jamendo API is free for non-commercial use only; talk to Jamendo licensing before any monetization.
