# Le Carnet des Douze

<!-- impeccable:product-schema 1 -->

Tracking app for Dofus 3: archmonsters and bosses (Dofus Ocre), wanted notices, quests and dungeons, for a single character.

The question the app must answer: **"What am I doing tonight?"**

## 1. Reference files

Paths are relative to `docs/`.

| Path | Role |
|---|---|
| `PRODUCT.md` | This specification |
| `references/maquettes/zones.html` | Desktop home screen, view by zone |
| `references/maquettes/archimonstres.html` | Monster album, desktop (shows archmonsters only) |
| `briefs/archmonsters.md` | Confirmed brief for the Monsters screen |
| `GLOSSARY.md` | Vocabulary, with French equivalents and names in code |
| `references/maquettes/ce-soir.html` | Dropped screen, not to be carried over |
| `references/maquettes/runtime.js` | Small engine that renders the mockups, not to be reused in the app |
| `references/maquettes/polices/` | Barlow font and its licence |
| `references/captures/*.png` | Reference images of the screens |
| `references/donnees/archimonstres.exemple.json` | 12 sample archmonsters, in the original French format (replaced by `public/data/`) |

To view a mockup, open the `.html` file in a browser. Everything works offline, font included.

**The mockups are authoritative for appearance. This document is authoritative for behavior.** In the mockups, each screen keeps its own data and everything is lost on reload: that is the first thing to fix in the app.

Mockup elements not to carry over: the "Perso" selector, the Vulkania banner, the "Ce soir" link and the `ce-soir.html` screen, and on the album screen the "Archimonstres" title (now "Monstres"), the − / + counter, the "Doublons" filter, the "Rechercher" / "Échanger" button and "repère tes doublons" in the subtitle.

### Language

The interface is in French (`fr` locale), addressing the player as "tu": reuse the labels from the mockups and the French terms from the glossary. Sort names and format numbers and dates with the `fr` locale. The code, the routes and the documentation are in English.

## 2. Scope

- A single character, with no selector or profile management
- Album of archmonsters and bosses, to check off captures
- Wanted notices, quests and dungeons to check off
- View by zone that groups all objectives
- Automatic saving, export and import of the progression

### Out of scope
- Phone: the app targets desktop only for now.
- Reading the game automatically (network packets or memory). Input stays manual.

## 3. Proposed technical choices

| Need | Choice | Reason |
|---|---|---|
| Interface | React, TypeScript, Vite | The mockups split easily into components |
| Navigation | React Router | Two screens, one address each |
| State and storage | TanStack DB, with its IndexedDB collections | No server or account, screens update automatically |
| Model | Zod | Schemas, types, validation of data and imports |
| Errors | Effect | Handling of fallible operations: opening the database, import and export |
| Installation | PWA | Installable on desktop, usable offline |
| Tests | Vitest and Playwright | Calculation rules, then full flows |

React, TypeScript, Vite, TanStack DB, Zod, Effect, React Router and Vitest are installed. The PWA setup and Playwright are not yet.

## 4. Data model

The **catalogue** is game data; the **progression** is player data. A game update must never erase a progression.

These types exist, derived from Zod schemas: `Monster` and `TrackedMonster` in `src/domains/monster/types/monster.ts`, `SoulStone` in `src/domains/monster/types/soul-stone.ts`. `Zone` and `Preferences` are still to be written. Wanted notices, quests and dungeons have no type yet: model them once their data is found (section 9).

```ts
// Catalogue
type Zone = { id: string; name: string };

type SoulStoneSize = 'small' | 'medium' | 'large' | 'huge';

type SoulStone = { id: SoulStoneSize; name: string; maxLevel: number };

type MonsterType = 'archmonster' | 'boss';

type Monster = {
  id: string;
  type: MonsterType;
  name: string;
  step: number;
  minLevel: number;
  maxLevel: number;
  soulStone: SoulStoneSize;  // based on maxLevel, see section 5
  zoneIds: string[];
};

// Progression
type TrackedMonster = Monster & { captured: boolean };

type Preferences = { activeZoneId?: string };
```

Unique key: `id` for monsters and soul stones.

`public/data/` is the source of the game data. At startup, the archmonsters and bosses missing from the local database are added to it, where `captured` is saved with them. Monsters already saved are never changed or deleted: a catalogue update only adds new ones. Soul stones are added the same way, in their own collection, and hold no player data.

## 5. Calculation rules

To be written as pure functions and tested first.

1. **Captured**: `captured` is true. Otherwise, the monster is missing. Archmonsters and bosses follow the same rules.
2. **One source of truth**: checking a monster, in Zones or in the album, sets `captured` on the same saved monster. Unchecking it clears it.
3. **Ocre progress**: captured monsters, divided by the catalogue total: 337 today, 286 archmonsters and 51 bosses. Do not hard-code it.
4. **Remaining objectives in a zone**: uncaptured monsters, plus the zone's uncompleted objectives.
5. **Objective present in several zones**: visible in each, counted only once in global totals.
6. **Blocked quest**: at least one prerequisite is not completed. It stays visible, with the name of the missing prerequisite.
7. **Soul stones needed**: one per uncaptured monster, based on its `maxLevel`.

| Stone | Maximum level |
|---|---|
| Small | 50 |
| Medium | 100 |
| Large | 150 |
| Huge | 190 |

## 6. Screens

### Zones, `/zones` (home)
- One tile per zone: name, remaining objectives, progress bar
- "Tout" / "À faire" filter
- Archmonsters and bosses as cards; wanted notices, quests and dungeons as lists
- Clicking a card or a row changes its state
- States to handle: completed zone, zone without monsters, blocked quest

### Monsters, `/archmonsters`
- Titled "Monstres", in the page and the navigation. Shows archmonsters and bosses in the same grid, with the same cards
- Stones needed, progress, search by name
- Capture filter: "Tous", "Capturés", "Manquants"
- Type filter: "Tous les types", "Archimonstres", "Gardiens". It combines with the capture filter and search
- Sorting: "A–Z", "Par étape", "Par niveau"
- Each card writes its soul stone size after the level range: "Niv. 35 à 47 · Petite" (not in the mockup). A boss has a single level and is marked in writing: "Gardien · Niv. 50 · Petite"
- Pressing anywhere on a card checks or unchecks the capture (not in the mockup)
- Search ignores case and accents
- Full list: check smoothness, then virtualize the grid if necessary

## 7. Style

Font: **Figtree** (400, 500, 600, 700), loaded from Google Fonts in `index.html`.

```css
:root {
  --color-bg-alternate: #f2f2f8;
  --color-bg-base: #ffffff;
  --color-bg-brand: #040037;
  --color-fg-brand: #040037;
  --color-fg-inverse: #ffffff;
  --color-fg-neutral: #33323d;
  --color-fg-subtle: #757388;

  --space-2xs: 4px;
  --space-xs: 8px;
  --space-s: 12px;
  --space-m: 16px;
  --space-l: 20px;
  --space-xl: 24px;
  --space-2xl: 32px;
  --space-3xl: 40px;

  --font-size-xs: 14px;
  --font-size-s: 15px;
  --font-size-m: 16px;
  --font-size-l: 17px;
  --font-size-xl: 20px;
  --font-size-2xl: 22px;
  --font-size-3xl: 26px;
  --font-size-4xl: 40px;

  --font-weight-regular: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;

  --radius-2xs: 2px;
  --radius-xs: 6px;
  --radius-s: 12px;
  --radius-m: 14px;
  --radius-l: 20px;
  --radius-xl: 24px;
}
```

- Margins, paddings and gaps use the `--space-*` tokens, text sizes the `--font-size-*` tokens (`m` is the body text). Round mockup values that are not on the scale to the nearest step, up when halfway.
- Corners use the `--radius-*` tokens: `2xs` for thin bars, `xs` for the main progress bar, `s` for badges, `m` for rows and tiles, `l` for cards and panels, `xl` for pills and round buttons.
- The brand color marks what is active or done. What is missing stays grey.
- The stone of a captured monster takes the color of its size: green, orange, purple or blue.
- Clickable area of at least 44 px.
- State is always written, never indicated by color alone.
- Keyboard navigation is possible, with a visible outline.

## 8. Components

| Component | Used in |
|---|---|
| `Header` | All |
| `Pills` (filters, sorting) | All |
| `ProgressBar` | All |
| `StoneMedallion` | All |
| `Card` (pressable frame of the cards) | All |
| `Image` (square, lazy-loaded image) | All |
| `MonsterCard` | Monsters |
| `CaptureCard` | Zones |
| `ObjectiveRow` | Zones |
| `ZoneTile` | Zones |
| `StonesNeeded` | Monsters |

## 9. Data to gather

| Data | Status |
|---|---|
| Archmonsters | Full list (286), taken from DofusDB, in `public/data/monsters.json` |
| Zones of each archmonster | Taken from Duffus on 2026-12-24, completed from DofusDB. Zone names (152) are in `public/data/zones.json`, links in the `zoneIds` of each monster. Those in the mockups are fictional |
| Bosses | The 51 of the Dofus Ocre quest, in the same file, with `type: 'boss'`. Shown in the album and in Zones, and counted in the totals |
| Wanted notices, quests, dungeons | To be found. Those in the mockups are fictional |

Before reusing a site's list, ask its author for permission. Monster illustrations belong to Ankama: check their terms of use before publishing the app. They are in `public/images/monsters/`, one `<monster id>.png` each, downloaded from Duffus on 2026-12-25.

State in the app that it is neither official nor affiliated with Ankama.

## 10. Build order

1. **Foundation**: project, styles, navigation, shared components
2. **Data**: catalogue, local database, calculation rules and their tests
3. **Monsters**: complete screen, connected to the database
4. **Zones**: same data source as the album
5. **Backup**: JSON export and import
6. **PWA**: installation and offline mode

## 11. The app is finished when

- [ ] Capturing a monster in Zones updates the album, the stones and the progress
- [ ] Reloading the page loses nothing
- [ ] Re-importing an export restores exactly the same progression
- [ ] An invalid import file is rejected without touching existing data
- [ ] Everything can be done with the keyboard
- [ ] The app works offline after a first visit

## 12. Getting started with a coding assistant

> Read `docs/PRODUCT.md`, then open the `zones.html` and `archimonstres.html` mockups and their screenshots. Complete step 1 of section 10, then stop so I can approve it. Follow the appearance of the mockups, but do not reuse `runtime.js`. Do not invent any game data: use the files in `public/data/` and report what is missing.

---

The sections below are the product record read by the Impeccable design skill. They are unnumbered so that references to sections 1 to 12 stay valid.

## Platform

web

## Users

One user: the author, a Dofus 3 player tracking a single character. No public release or onboarding of other players is planned.

The app sits beside the game, on a second screen or in a neighboring window, and objectives are ticked off live while hunting. The game holds the player's attention; the app gets short glances and quick edits.

## Product Purpose

Answer "What am I doing tonight?" by showing what remains to be done, zone by zone, and keep an up-to-date record of the progression. Success is defined by the checklist in section 11.

## Positioning

- **Focused on one character:** no profiles, selector or multi-account management.
- **Local and offline:** no account or server. The progression stays on the player's machine and can be exported.

## Operating Context

- Desktop only, open alongside Dofus 3 during play.
- Input is manual: the app never reads the game (section 2).

## Capabilities and Constraints

Scope is in section 2, calculation rules in section 5, screens in section 6. Terminology is in `GLOSSARY.md`.

## Brand Commitments

- Name: "Le Carnet des Douze".
- Interface in French, addressing the player as "tu".
- The mockups are the binding reference for appearance (section 1), with the tokens of section 7.
- The app states that it is neither official nor affiliated with Ankama.

## Evidence on Hand

- Real data: `public/data/monsters.json` (286 archmonsters, 51 bosses) and `public/data/zones.json` (152 zones).
- Missing, never to be invented: wanted notices, quests and dungeons. Those in the mockups are fictional.
- Monster illustrations: `public/images/monsters/<monster id>.png`, for all 337 monsters. They belong to Ankama.

## Product Principles

1. **Readable at a glance.** The player is looking at the game; what remains to be done must be found without searching.
2. **Quick to update mid-hunt.** Recording a capture takes one action and never interrupts play.
3. **One character, no more.** Do not add profile, account or sharing concepts.
4. **The progression belongs to the player.** It works offline, survives reloads and catalogue updates, and can be exported.

## Accessibility & Inclusion

No formal standard is set. The requirements of section 7 apply: full keyboard use with a visible outline, state always written and never conveyed by color alone, clickable areas of at least 44 px.
