# Changelog

One changelog for the whole project. Each entry is tagged `[web]` or `[api]`.
Folders: `web/` (Next.js app) and `api/` (NestJS server, coming next).

## 2026-12-18

### [web] Landing (`web/src/features/landing`)
- Short, public landing in French and English: Hero (animated showcase player), Demo (live mood slider + country chips), Features (bento cards), Gratuit et légal (statement, drawing rules, license sheet with CC stamp), final CTA, footer.
- Mobile header is Logo + Login only. Language switcher: header on desktop, footer on mobile.
- Texts live in `web/messages/{fr,en}.json` (next-intl, cookie `NEXT_LOCALE`, then `Accept-Language`, default `fr`, no URL prefix).

### [web] Design system
- Dark-first, monochrome neutrals. Brand color `#4169E1` lives in the theme tokens (`--primary`); font is Plus Jakarta Sans everywhere (Geist Mono only for `font-mono`). Icon and logo are unchanged.
- "Hum" (the Zzzz feel): `src/components/hum/HumWaves.tsx` + `src/styles/hum.css` (flowing waves, floating, ±1px vibrato on hover, soft springs). It is a signature of the whole product.
- Ripple on press: `src/components/ripple/` (`RippleRoot` in the root layout). Every shadcn `Button` ripples; `data-ripple` to add, `data-no-ripple` to opt out.
- Touch behavior like a native app: custom `:hover` only inside `@media (hover: hover)`, `:active` pressed state, no tap highlight.
- `ui/button.tsx` is the standard shadcn button (no custom variants/sizes). Old `xl` size became `lg` + `h-11`; `provider` variant became `outline`.

### [web] App shell, stage 1 (`web/app/dashboard`, `web/src/components/navigation`)
- Glass header and bottom bar, plain content area with ambient hum, new `Tab` (pill on mobile, full row on desktop), cleaner desktop sidebar content, white "+" button in the bottom bar.
- Not restyled yet: mini-player, top header and search, mobile sidebar, pages (home, explore, library, search, profile, auth).

### [web] Auth (temporary)
- `src/lib/auth/bypass.ts`: the dashboard guard, the account verification check and the OTP overlay are skipped so the app UI can be worked on without logging in. ON by default; set `NEXT_PUBLIC_AUTH_BYPASS=false` to enforce the old guard again.
- Plan: replace the whole auth layer with Supabase Auth (Google and email), the API only verifies Supabase JWTs.

### [web] Project structure and cleanup
- App folder is at `web/app`, everything else under `web/src`.
- Removed unused shadcn modules (accordion, alert, badge, breadcrumb, carousel, chart, checkbox, collapsible, context-menu, hover-card, menubar, navigation-menu, pagination, resizable, scroll-area, sidebar, switch, table, tabs, textarea, toggle, toggle-group, tooltip) and the dependencies only they used. Re-add with `npx shadcn@latest add <name>`.
- Bundled commercial mp3 files were removed from `public/audio` (not legal to distribute). `app/api/song/route.ts` still lists them as mock data until the Jamendo backend replaces it.

### To do
- [web] Legal pages: `/legal/conditions`, `/legal/confidentialite` (linked from the footer).
- [web] Restyle mini-player, header/search, mobile sidebar, then the pages. Clean the `!` overrides page by page.
- [web] Unused dependencies left for you to decide: `chart.js`, `react-chartjs-2`, `react-audio-player`, `react-share`.
- [web] ESLint config fails with eslint-config-next 16 (flat config); check `eslint.config.mjs`.
- [api] Supabase JWT guard, `profiles` table (Prisma), Jamendo `MusicProvider` with cache. Jamendo API is free for non-commercial use only; talk to Jamendo licensing before any monetization.
