# Le Carnet des Douze

Progress tracker for Dofus 3: archmonsters (Dofus Ocre), wanted notices, quests and dungeons, for a single character. Desktop only, no account, no server.

It is neither official nor affiliated with Ankama.

## Status

Early stage: `npm start` shows the layout and navigation, with empty screens. Monsters and soul stones are saved in the local database at startup, but the screens do not read them yet.

| Part                                                   | State                            |
| ------------------------------------------------------ | -------------------------------- |
| Game catalogue: 286 archmonsters, 51 bosses, 152 zones | Done, in `public/data/`          |
| Monsters and soul stones: loading, validation, storage | Done, in `src/domains/monster/`  |
| Zones: loading and validation                          | Not started                      |
| Calculation rules                                      | Not started                      |
| Wanted notices, quests and dungeons                    | Data still to be found           |
| Layout, styles and navigation                          | Done                             |
| Screens, export/import, offline mode                   | Not started                      |
| Tests                                                  | Vitest; Playwright not installed |

The build order is in [section 10 of the spec](docs/PRODUCT.md#10-build-order).

## Getting started

Requires Node.js and npm (checked with Node 24).

```bash
npm install
npm start
```

| Command           | Effect                                          |
| ----------------- | ----------------------------------------------- |
| `npm start`       | Start the Vite dev server                       |
| `npm run build`   | Type-check, then build into `dist/`             |
| `npm test`        | Run the tests (Vitest)                          |
| `npm run preview` | Serve the production build                      |
| `npm run lint`    | Check formatting (Prettier), then lint (ESLint) |
| `npm run format`  | Format the files with Prettier                  |

## Stack

React 19 with React Compiler, TypeScript and Vite. TanStack DB (state and IndexedDB storage), Zod (data model) and Effect (fallible operations) are in place. React Router handles navigation and Vitest runs the tests. The PWA setup and Playwright are planned.

## Structure

```
docs/            specification, glossary, mockups and screenshots
public/data/     game catalogue: monsters.json, zones.json, soul-stones.json
src/app/         App.tsx (routing) and the pages of the two screens
src/components/  layout and shared components
src/domains/     one folder per domain: monster
src/services/    HTTP client and local database
src/styles/      global styles and design tokens
src/types/       shared types: errors
```

## Documentation

- [docs/PRODUCT.md](docs/PRODUCT.md): product specification
- [docs/briefs/](docs/briefs/): confirmed design brief of each screen
- [docs/GLOSSARY.md](docs/GLOSSARY.md): vocabulary, with French equivalents and names in code
- [AGENTS.md](AGENTS.md): conventions and target architecture, for coding agents and contributors

## Data sources

Monsters come from [DofusDB](https://dofusdb.fr). Zones come from [Duffus](https://duffus.fr), completed from DofusDB. Game names stay in French.
