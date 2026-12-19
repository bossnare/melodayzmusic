# MelodayzMusic: project context

Kept in the repo root. Give it to Claude at the start of a new chat. Update it when a decision changes.

## Product
- Free, legal music streaming web app for the public. Catalog: independent artists from all countries (Jamendo, Creative Commons). Not Malagasy-specific.
- Monetization is possible much later. It would require talking to Jamendo licensing first (the free API is for non-commercial use).
- Licence of each track must always be shown in the player.

## Stack and architecture
- Next.js 16 (client) + NestJS (server), PostgreSQL + Prisma, Tailwind v4, TypeScript. Monorepo `web`, `api`.
- Modular monolith + pragmatic clean architecture (skipped for simple features) + feature-based vertical slices (`src/features/<name>/`).
- Music source behind a `MusicProvider` adapter (Jamendo first, Audius possible later). Cache API responses in the backend (request limits).

## Design
- Dark-first, premium, monochrome neutrals. Brand color #4169E1 lives in theme tokens (`--primary`), used discreetly. Inspired by Apple Music, not a copy.
- Font: Plus Jakarta Sans everywhere (Geist Mono only for `font-mono`).
- Existing icon and logo (`MelodayzMusic` component) must NOT change.
- Motion language "hum" (the Zzzz of Melodayzzz): slow flowing sine waves, soft floating, ±1px vibrato on hover, slightly under-damped springs, soft ripple on press. Respect `prefers-reduced-motion`.

## Conventions
- Buttons: standard shadcn `ui/button.tsx` only (no custom variants/sizes, avoid `!` overrides). Ripple is global via `RippleRoot` (`data-no-ripple` to opt out).
- i18n: next-intl, cookie-based (no URL prefix), `fr` (default) and `en`, files in `web/messages/`.
- Landing is short on purpose (hero, features with "Soon" badges, CTA, footer). Legal pages `/legal/conditions` and `/legal/confidentialite` still to create.

## Roadmap
- v1: auth (exists), Jamendo catalog + search, persistent player, likes/playlists/history, mood slider, time-of-day playlists, audio visualizer.
- v1.5: browse by country/language, playlist from a sentence, indie discovery mode.
- v2: listening rooms (listen together), listening profile, artist uploads (existing ARTIST role + S3) for local artists.
- Idea: low-data mode / PWA for markets where data is expensive.

## Working rules (to save usage)
- Prefer code patches (only changed files). No Artifact preview unless asked.
- Send only the files needed, not the whole zip, when possible.
- Short answers, one question at a time.

## Zip rule
- When returning a zip, return the whole app (`web` = web, later `api` = server): changed files + unchanged files still needed; delete obsolete ones. No `node_modules`, no `.env*`.
- Web only for now; when server work starts, return the full server.

## Touch rule
- Mobile must behave like a native app: no hover on touch. Use Tailwind 4 `hover:` (already `@media (hover: hover)`) and put any custom `:hover` inside `@media (hover: hover)`. Give pressable things an `:active` state (global rule scales shadcn buttons) plus the ripple.

## App redesign rule
- The app (shell, dashboard, explore, library, search, profile, auth) must be redesigned with the Melodayz design language defined above (the landing is the reference), NOT by keeping the existing look. The change must be clearly visible, not a light touch-up. Reuse existing logic and routes; replace the visuals.

## The hum is permanent
- The "hum" (the Zzzz feel of Melodayzzzz) is a signature of the whole product, not just the landing. Every screen of the app should carry it in a subtle way: slow flowing waves in the background, soft floating, ±1px vibrato on hover, slightly under-damped springs, ripple on press. Keep it calm and always respect `prefers-reduced-motion`.

## App UI vs landing
- Same design language as the landing (glass cards like the features section, neutral dark, #4169E1 in tokens, hum, ripple), but it must look and behave like a real app, not marketing: content first, denser, persistent navigation (sidebar on desktop, bottom tab bar on mobile), persistent mini-player, quick actions, skeleton loading and empty states, no hero-size headlines or promo copy.

## Folders and files rules
- Folders: `web/` (client) and `api/` (server). Project root has `README.md`, `CHANGELOG.md` and `CONTEXT.md` (one for the whole project, entries tagged [web] / [api]).
- On every change: return the updated `CHANGELOG.md`, `README.md` (and `CONTEXT.md` when a decision changes) as separate files (not inside the zip). Return a zip of the full app only when asked; otherwise changed files only.
- Latest local web matches `web_3.zip` (plus a lockfile refresh).

## Auth plan
- Supabase Auth (Google, email); the API only verifies Supabase JWTs; `profiles` table. Temporary web bypass: `NEXT_PUBLIC_AUTH_BYPASS=false` to enforce the old guard.
