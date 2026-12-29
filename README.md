# Le Carnet des Douze

Progress tracker for Dofus 3: archmonsters (Dofus Ocre), wanted notices, quests and dungeons, for a single character. Desktop only, no account, no server.

It is neither official nor affiliated with Ankama.

## Status

Early stage: the Monsters screen shows every monster and the progress, and saves captures in the local database. The Zones screen is still empty.

| Part                                                   | State                           |
| ------------------------------------------------------ | ------------------------------- |
| Game catalogue: 286 archmonsters, 51 bosses, 152 zones | Done, in `public/data/`         |
| Monsters and soul stones: loading, validation, storage | Done, in `src/domains/monster/` |
| Zones: loading and validation                          | Not started                     |
| Calculation rules: Ocre progress, soul stone size      | Done                            |
| Calculation rules: stones needed, zones, quests        | Not started                     |
| Wanted notices, quests and dungeons                    | Data still to be found          |
| Layout, styles and navigation                          | Done                            |
| Monsters screen: grid, captures, progress              | Done                            |
| Monsters screen: search, filters, sorting, stones      | Not started                     |
| Zones screen, export/import, offline mode              | Not started                     |
| Docker image, lint, tests and build in CI              | Done                            |
| Tests                                                  | Vitest, unit tests              |

The build order is in [section 10 of the spec](docs/PRODUCT.md#10-build-order).

## Getting started

Requires Node.js and npm (checked with Node 24; CI and the Docker image use Node 26).

```bash
npm install
npm start
```

| Command           | Effect                                          |
| ----------------- | ----------------------------------------------- |
| `npm start`       | Start the Vite dev server                       |
| `npm run build`   | Type-check, then build into `dist/`             |
| `npm run preview` | Serve the production build                      |
| `npm run lint`    | Check formatting (Prettier), then lint (ESLint) |
| `npm run format`  | Format the files with Prettier                  |

### Docker

The `Dockerfile` builds the app and serves it with nginx, configured in `nginx.conf`:

```bash
docker build -t dofus .
docker run --rm -p 8080:80 dofus
```

The app is then at <http://localhost:8080>. The progression stays in the browser, tied to that address: it is not shared with the dev server.

### Continuous integration

On each pull request and each push to `main`, `.github/workflows/main.yml` runs the lint and the build, and builds the Docker image without publishing it.

## Stack

React 19 with React Compiler, TypeScript and Vite. TanStack DB (state and IndexedDB storage) and Zod (data model) are in place. React Router handles navigation. Vitest runs the unit tests. The PWA setup is planned.

## Structure

```
docs/            specification, glossary and screen briefs
public/data/     game catalogue: monsters.json, zones.json, soul-stones.json
public/images/   monster illustrations, icons and card backgrounds
src/app/         App.tsx (routing), the layout and the pages of the two screens
src/components/  shared components
src/contexts/    notifications
src/domains/     one folder per domain: monster
src/functions/   generic helpers: results, data loading
src/services/    HTTP client and local database
src/styles/      global styles and design tokens
src/types/       shared types: errors, results, notifications, icons
skills/          local skills for coding agents, installed with apm.yml
```

## Documentation

- [docs/PRODUCT.md](docs/PRODUCT.md): product specification
- [docs/briefs/](docs/briefs/): confirmed design brief of each screen
- [docs/GLOSSARY.md](docs/GLOSSARY.md): vocabulary, with French equivalents and names in code
- [AGENTS.md](AGENTS.md): conventions and target architecture, for coding agents and contributors

## Data sources

Monsters come from [DofusDB](https://dofusdb.fr). Zones come from [Duffus](https://duffus.fr), completed from DofusDB. Game names stay in French.
