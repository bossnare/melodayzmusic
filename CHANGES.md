# Melodayz web: full app (apps/client), changes since your zip

## 0. Before copying
- Delete the old folder `apps/client/src/features/landing` (files were removed/renamed), then copy this patch over `apps/client`.
- Install: `bun add next-intl` (or npm/pnpm). next-intl 4.17.x supports Next 16.

## 1. Files in this patch
- `next.config.ts`                      -> wrapped with next-intl plugin (no URL prefix, no middleware/proxy needed)
- `messages/fr.json`, `messages/en.json`
- `src/i18n/{config,request,actions}.ts`   -> locale = cookie NEXT_LOCALE > Accept-Language > fr
- `src/components/i18n/LocaleSwitcher.tsx`
- `src/app/layout.tsx`                  -> async, `<html lang={locale}>`, NextIntlClientProvider (also: single font Plus Jakarta Sans)
- `src/styles/globals.css`              -> monochrome tokens + brand #4169E1 + font mapping
- `src/features/landing/**`             -> Hero, Features, FinalCta, Footer (short landing)
- `src/app/page.tsx`

## 2. Button (clean shadcn)
- `src/components/ui/button.tsx` is now the standard shadcn one (no `provider` variant, no `xl` size, no `ButtonProps` export).
  To use the official file instead: `npx shadcn@latest add button --overwrite`.
- Migrated: `types/motions/motionButton.interface.ts`, `auth/AuthCtaButton.tsx`, `auth/Provider.tsx`,
  `navigation/Sidebar.tsx`, `songs/ui/player-drawer.tsx` (`xl` -> `lg` + `h-11`; `provider` -> `outline`).
- Still to review by hand: many call sites use `!` overrides (`pl-1!`, `hover:bg-transparent!` ...). They still work, but are the "hacks" to clean up page by page.

## 3. To create (footer links)
- `/legal/conditions`, `/legal/confidentialite` pages do not exist yet.

## 4. Ripple (touch feedback)
- `src/components/ripple/{RippleRoot.tsx,ripple.css}` + `<RippleRoot />` in `layout.tsx`.
- Every shadcn `Button` ripples automatically; add `data-ripple` to any other pressable, or `data-no-ripple` to opt out.
- Disabled with `prefers-reduced-motion`. Button.tsx stays the standard shadcn file.

## 5. Cleanup in this full zip
- Removed unused shadcn modules: accordion, alert, badge, breadcrumb, carousel, chart, checkbox, collapsible, context-menu, hover-card, menubar, navigation-menu, pagination, resizable, scroll-area, sidebar, switch, table, tabs, textarea, toggle-group, toggle, tooltip (re-add with `npx shadcn@latest add <name>` when needed).
- Removed dependencies only they used: @radix-ui/react-{accordion,checkbox,collapsible,context-menu,hover-card,menubar,navigation-menu,scroll-area,switch,tabs,toggle,toggle-group,tooltip}, react-resizable-panels, recharts. Added: next-intl. `bun.lock` updated.
- NOT in this zip: `.env*` files (keep yours) and `public/audio/*.mp3` (8 commercial songs, 22 MB, not legal to distribute).
  `src/app/api/song/route.ts` still points to them as dev mock data; replace it with the Jamendo backend.
- Still unused but left untouched (yours to decide): chart.js, react-chartjs-2, react-audio-player, react-share.
- Checked with real deps: `tsc --noEmit` = 0 errors; eslint on changed files = 0 errors.

## 6. Touch behavior (mobile feels like an app)
- Tailwind 4 already applies `hover:` only on devices with real hover. Our own CSS now follows the same rule: every `:hover` is inside `@media (hover: hover)`.
- Pressed feedback instead of hover on touch: `:active` scale for buttons (global rule in `globals.css`, base layer) + ripple.
- `-webkit-tap-highlight-color: transparent`, `touch-action: manipulation`, no text selection on controls.

## 7. Landing: Demo + Gratuit et légal (copy each file to the same path in `web/`)

New:      src/features/landing/sections/Demo.tsx, Legal.tsx, demo-tracks.ts
Modified: src/features/landing/Landing.tsx (order: Hero, Demo, Features, Legal, CTA, Footer)
          src/features/landing/landing.css (demo + legal styles appended)
          messages/fr.json, messages/en.json (Landing.demo, Landing.legal)

Checked on your project with real dependencies: `tsc --noEmit` = 0 errors.
