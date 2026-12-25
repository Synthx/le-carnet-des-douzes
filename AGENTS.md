# AGENTS.md

This file provides guidance to AI coding agents when working with code in this repository.

## Project

"Le Carnet des Douze": a desktop-only, offline, single-character progress tracker for Dofus 3 (archmonsters, wanted notices, quests, dungeons). The UI is in French (`fr` locale, addressing the player as "tu"), including accessible names and page titles; code, routes and docs are in English.

`src/` holds the layout (`src/components/`), routing (`src/app/App.tsx`), the pages of the two screens (`src/app/pages/`), the generic services (`src/services/`: HTTP client and local database) and the domains (`src/domains/`). `monster` is the only domain so far: monster and soul stone types, and the services that load, validate and save them. `src/app/App.tsx` combines both syncs and passes them to `Layout`, which runs them at startup and shows a loader in place of the page until they finish. The Monsters page shows every saved monster in a grid (`MonsterGrid`) and saves captures; its search, filters, sorting, stones needed and progress are not built yet. The Zones page is still empty; zones are not loaded, and the calculation rules are not written. The product is specified in `docs/PRODUCT.md`; read it before implementing a feature. Section 10 gives the build order.

## Commands

```bash
npm start        # Vite dev server (there is no "dev" script)
npm run build    # type-check (tsc -b), then vite build
npm test         # Vitest, run once
npm run lint     # Prettier check, then ESLint
npm run format   # Prettier, write
npm run preview  # serve the production build
npx tsc -b       # type-check only
```

Vitest runs the `*.spec.ts` files under `src/` in Node, with `fake-indexeddb` standing in for the browser database. Playwright (full flows) is proposed by the spec but not installed yet.

## Sources of truth

- **Behavior:** `docs/PRODUCT.md`, completed by one confirmed brief per screen in `docs/briefs/` (read it before building that screen).
- **Vocabulary:** `docs/GLOSSARY.md` maps each term to its French equivalent and its name in code. Use these names; add new domain terms there.
- **Appearance:** `docs/references/maquettes/zones.html` and `archimonstres.html` (open in a browser), with screenshots in `docs/references/captures/`. Their dark and ochre colors are outdated: use the color tokens instead. Reuse their French labels in the UI.
- **Do not carry over from the mockups:** `runtime.js` (a rendering shim for the mockups only), `ce-soir.html` and its "Ce soir" link, the "Perso" selector, the Vulkania banner, and in `archimonstres.html` the − / + counter, the "Doublons" filter and the "Rechercher" / "Échanger" button.
- **Game data:** never invent any. `public/data/monsters.json` (every Dofus Ocre monster, with a `type` of `archmonster` or `boss`) and `public/data/zones.json` hold the real catalogue. Monsters are described by the Zod schema `monsterSchema` in `src/domains/monster/types/monster.ts`; zones have no schema yet. `public/data/soul-stones.json` holds the soul stone sizes, with their French name and maximum level (`SoulStone` in `src/domains/monster/types/soul-stone.ts`). `monsters.json` was generated from DofusDB, but the sync script is no longer in the repository, so it cannot be regenerated: do not edit it by hand. Quests, wanted notices and dungeons are still missing; everything shown in the mockups is fictional. Report missing data instead of filling it in.

## Stack

Use TanStack DB, Zod and Effect, as listed in section 3 of the spec.

- **TanStack DB** (`@tanstack/react-db` 0.5, which brings `@tanstack/db` 0.15) holds the state, and components read it with `useLiveQuery`. Persist progression with the built-in IndexedDB support: `createIndexedDB` once at startup, then `createCollection(indexedDBCollectionOptions({ db, name, schema, getKey }))` for each store. No Dexie or extra adapter is needed. Increment the database `version` when adding a store.
- **Zod** (`zod` v4) defines the data model and validates data and imports. Derive types with `z.infer`. Zod schemas implement Standard Schema, so pass them to a collection directly. Do not use Effect's `Schema`.
- **Effect** (`effect` v4; many online examples target v3) handles fallible work such as loading data, database access and import/export. Services return Effects with typed errors (`src/types/data.ts`) and never run them: only the app edge, such as `src/components/Layout.tsx`, does. Keep the calculation rules as plain pure functions.
- `@tanstack/db` also exports `createEffect` and an `Effect` type, unrelated to the `effect` package. Watch auto-imports.
- For API details, check the installed versions: `node_modules/@tanstack/db/skills/` has usage guides, and the `.d.ts` files are documented.

React Router (`react-router` v8) handles navigation. The PWA setup from the spec is not installed yet.

Declare React components as typed constants: `const Name: FC<NameProps> = ({ … }) => { … };`, with `import type { FC } from 'react'`.

Style components with SCSS Modules (`Name.module.scss`, compiled by `sass-embedded`) and the design tokens in `src/styles/_tokens.scss`. Use the `--space-*` tokens for margins, paddings and gaps, the `--font-size-*` and `--font-weight-*` tokens for text and the `--radius-*` tokens for border radii, never raw values.

React Compiler is enabled through `@rolldown/plugin-babel` in `vite.config.ts`, so manual `useMemo`/`useCallback` is generally unnecessary.

`tsconfig.app.json` sets `erasableSyntaxOnly` (no enums, namespaces or constructor parameter properties) and `verbatimModuleSyntax` (use `import type` for types).

ESLint requires `type` instead of `interface` (`consistent-type-definitions`) and forbids `any`.

## Domain modeling

### Folder structure

This is the target structure. Create a folder only when it has something to hold.

Organize code by domain first, then by technical role. Feature code lives in `src/domains/<domain>/`; `src/app/` holds the routing and the pages, which compose the domains; the other global folders under `src/` hold only generic building blocks that know nothing about any domain.

```
src/
├── app/                                        ← App.tsx (routing)
│   └── pages/                                  ← one page per route, composes the domains
├── domains/
│   └── <domain name>/                          ← one folder per domain
│       ├── functions/                          ← pure business logic
│       ├── services/                           ← adapters: API clients, repositories, tracking
│       ├── types/                              ← domain types and ports
│       ├── config/                             ← domain configuration
│       └── constants/                          ← domain constants
├── functions/                                  ← generic helpers (cache, defined, error)
├── services/                                   ← HTTP client, cache, no domain terms
├── types/                                      ← shared types (Brand, Result)
├── config/  constants/
└── test/                                       ← setup.ts, mocks/, helpers/ shared by specs
```

Place framework-specific code (UI components, hooks, controllers, resolvers, jobs) in additional folders beside these, inside the domain it belongs to, or at the `src/` level when it is generic. Name those folders after the framework's conventions. Keep `functions/` and `types/` free of framework imports, so business logic stays testable without the framework.

Put each spec file next to the code it tests (`quantity.ts` and `quantity.spec.ts` side by side); `src/test/` holds only shared setup, mocks, and helpers.

## Intended architecture

- **Monsters (archmonsters and bosses) are saved with their `captured` boolean** in one IndexedDB collection, `monsters`. Both count in the totals. `public/data/` stays the source of the game data: at startup, `monsterService.sync` adds the monsters missing from the collection and never changes or deletes saved ones, so corrections to existing catalogue entries do not reach them. A catalogue update must never erase progression. `soulStoneService.sync` adds soul stones the same way to their own collection, `soulStones`, which holds no player data.
- **One source of truth for both screens.** `/zones` (home) and `/archmonsters` must read and write that same collection, `monsterCollection`. There is no counter.
- **Calculation rules (spec section 5) are pure functions**, written and tested before the UI that uses them. Two easy mistakes: totals come from the catalogue (never hard-code 337), and an objective in several zones appears in each but counts once in global totals.
- **Imports are all-or-nothing:** an invalid file is rejected without touching existing progression. Validate the whole file first: the collection's `utils.importData` is atomic for one store only, not across stores.

Design tokens (light palette, navy brand accent) are in spec section 7 and defined in `src/styles/_tokens.scss`. The Figtree font is loaded from Google Fonts in `index.html`; base element styles are in `src/styles/global.scss`, which loads the tokens. State must always be written as text, never conveyed by color alone, and everything must be usable by keyboard.
