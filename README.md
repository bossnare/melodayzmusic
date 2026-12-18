<p align="center">
  <img src="./apps/web/public/icon.svg" alt="Melodayz logo" width="72" height="72" />
</p>

<h1 align="center">MelodayzMusic</h1>

Free, legal music streaming for everyone. Independent artists from all countries (Creative Commons, via Jamendo), picked for your mood, the time of day and your country.

> Status: work in progress. The web app (landing and app shell) is being redesigned; the API is being rebuilt.

## Features

- Landing in French and English, with a live mood demo.
- Catalog from independent artists. The license of each track is always shown in the player.
- Planned: mood slider, playlists by time of day, browse by country and language, playlists, likes and history, listening together, artist uploads.

## Project structure

```
web/   Next.js web app (App Router)
api/   NestJS server (coming next)
```

## Stack

- Web: Next.js 16, React 19, Tailwind CSS 4, TypeScript, shadcn/ui, motion, next-intl, Bun.
- API: NestJS, Prisma, PostgreSQL.
- Auth (planned): Supabase Auth (Google, email). Right now the app guard is bypassed for UI work, see `CHANGELOG.md`.
- Music source: Jamendo through a `MusicProvider` adapter.

## Getting started

```bash
git clone https://github.com/bossnare/melodayzmusic.git
cd melodayzmusic/web
bun install
bun --bun run dev
```

Open `http://localhost:3000`. Copy your own `.env` files (they are not committed).

## Design principles

- Dark-first, monochrome, brand color `#4169E1` in the theme tokens, Plus Jakarta Sans.
- The "hum": a calm, continuous motion (flowing waves, soft floating, tiny vibrato, ripple on press) present across the whole product. Respect `prefers-reduced-motion`.
- Mobile behaves like a native app: no hover on touch, pressed states instead.
- Standard shadcn components only; avoid `!` overrides.

## Architecture

Modular monolith, pragmatic clean architecture (skipped for simple features), feature-based vertical slices (`web/src/features/<name>`).

## Music and licenses

Tracks come from artists who publish under Creative Commons. Do not add copyrighted audio to the repository. The Jamendo API is free for non-commercial use; commercial use needs an agreement with Jamendo.

## Contributing

Open an issue or a pull request. Describe user-visible changes in `CHANGELOG.md`.

## License

MIT, see [LICENSE](LICENSE).

## Contact

razafimangagervaischristo@gmail.com
