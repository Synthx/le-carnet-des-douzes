# Brief: Monsters album (`/archmonsters`)

Confirmed on 2026-12-24, extended to bosses the same day. Completes section 6 of [PRODUCT.md](../PRODUCT.md) for the build of this screen. If the two disagree, `PRODUCT.md` wins.

## Job

The player is hunting, with the app beside the game. The main task is to **record a capture**: find the name, check it, return to the game. Success is a few letters and one press, saved without a save button.

## Direction

- Follow the existing components and tokens. The original mockup is not in the repository; the elements section 1 of the spec drops stay dropped.
- The screen is titled "Monstres" and shows archmonsters and bosses in the same grid. Bosses use the same cards, although the mockup has none.
- One structural change: search, filters and sorting stay stuck to the top while scrolling, because the full list has 337 cards. Stones needed and progress scroll away with the page.
- Each card shows its quest step above the illustration ("Étape 26"), and writes its stone size after the level range: "Niv. 35 à 47 · Petite". The card shows no stone, so its size would otherwise be unknown.
- Cards do not write their state, unlike the mockup: a captured card has a brand-colored background, and its button is exposed as pressed to screen readers. This is an exception to the "state is always written" rule of `PRODUCT.md`.
- Each card shows the monster's illustration in place of the mockup's stone medallion, in color whether captured or not.
- A boss card starts that line with its type and has a single level: "Gardien · Niv. 50 · Petite". Archmonster cards do not write their type.
- A second group of pills filters by type: "Tous les types", "Archimonstres", "Gardiens".

## Recording

- Search ignores case and accents, treats `'` and `’` as the same, and combines with both filters.
- `/` focuses search and selects its text, ready for the next name.
- The whole card is one button that checks or unchecks the capture, and updates the card, the stones and the progress together.
- A card leaves as soon as it stops matching the capture filter: checked under "Manquants", unchecked under "Capturés".
- The next card then slides under the cursor. Ignore the second click of a double-click when it lands on a different card. With the keyboard, focus moves to the next card.
- Announce each change to screen readers, for example "Abrakadnuzar capturé".

## Display rules

- Progress is a bar with its percentage, then three counters: "Total", "Archimonstres", "Gardiens".
- Default view: "Tous", "Tous les types", "A–Z". Search, both filters and sort live in the URL, so a reload keeps them.
- "Par étape" and "Par niveau" (`minLevel`) break ties by name. Bosses are steps 17 to 19, so they come first by step.
- The percentage is rounded down: 336 / 337 must not show 100%.
- Totals come from the catalogue and count all 337 monsters: 286 archmonsters and 51 bosses. Stones and progress ignore the filters.

## States

| State | Behavior |
|---|---|
| Loading | Placeholders, never a false "0 / 337" |
| No captures yet | Normal grid, no card highlighted, no onboarding |
| No result | "Aucun monstre ne correspond. Change le filtre ou la recherche." |
| All captured | Stones at 0, 100%, and a specific message under "Manquants" |
| Catalogue or database fails to open | Explain and offer to retry; no editable cards |
| Save fails | The capture returns to its previous state, with a message |

## Limits

- The longest names have about 29 characters: allow two lines, and keep the controls aligned across a row.
- Narrow desktop window: fewer columns, and the toolbar wraps. No phone layout.
- Check smoothness with all 337 cards before adding virtualization.

## Out of scope

- Zones on cards.
- From the mockup: the "Perso" selector, the "Ce soir" link and the sample-data footer.
