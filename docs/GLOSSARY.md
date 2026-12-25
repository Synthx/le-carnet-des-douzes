# Glossary

Vocabulary used in the app, the code and the docs. The French column gives the term to show in the interface, as used in the mockups and on Duffus. Behavior is specified in [PRODUCT.md](PRODUCT.md); if the two disagree, `PRODUCT.md` wins.

The monster, soul stone and capture names are in `src/domains/monster/`. Zones have data in `public/data/zones.json` but no type in code yet. Wanted notices, quests and dungeons are not in code yet, because their data is missing.

## Game terms

| Term | French | In code | Meaning |
| --- | --- | --- | --- |
| Archmonster | Archimonstre | `'archmonster'` | Monster to capture for the Dofus Ocre quest |
| Boss | Gardien de donjon ("Gardien" on cards and filters) | `'boss'` | Dungeon boss to capture for the Dofus Ocre quest |
| Monster | Monstre | `Monster`, `MonsterType` | Any monster to capture for the Dofus Ocre quest: archmonster or boss |
| Dofus Ocre | Dofus Ocre | – | Dofus whose quest requires capturing the archmonsters and 51 bosses |
| Step | Étape | `step` | Stage of the Dofus Ocre quest a monster belongs to: 17 to 19 for bosses, 20 to 34 for archmonsters |
| Level range | Niveau | `minLevel`, `maxLevel` | Lowest and highest level of a monster. They are equal for bosses |
| Soul stone | Pierre d'âme | `SoulStone`, `SoulStoneSize`, `soulStone` | Item used to capture a monster; its size limits the monster's level |
| Zone | Zone | `zoneIds` | Place where objectives are found. A monster can be in several |
| Wanted notice | Avis de recherche | – | Objective: a wanted monster to defeat |
| Quest | Quête | – | Objective: a quest to complete |
| Dungeon | Donjon | – | Objective: a dungeon to complete |

### Soul stone sizes

A monster needs the smallest stone whose maximum level is at least its `maxLevel`. The sizes, their French names and their limits are in `public/data/soul-stones.json`.

| Size | French | In code | Maximum level |
| --- | --- | --- | --- |
| Small | Petite | `'small'` | 50 |
| Medium | Moyenne | `'medium'` | 100 |
| Large | Grande | `'large'` | 150 |
| Huge | Énorme | `'huge'` | 190 |

## App terms

| Term | French | In code | Meaning |
| --- | --- | --- | --- |
| Catalogue | Catalogue | `public/data/` | Game data, read-only |
| Progression | Progression | – | Player data. Survives catalogue updates |
| Album | Album | `/archmonsters` | Screen listing all archmonsters and bosses, titled "Monstres" |
| Objective | Objectif | – | Wanted notice, quest or dungeon to check off. In a zone's remaining count, uncaptured monsters are included too |
| Completed objective | Objectif fait | – | Objective the player has done |
| Prerequisite | Prérequis | – | Objective to complete before another one |
| Blocked quest | Quête bloquée | derived | Quest with at least one uncompleted prerequisite |
| Tracked monster | – | `TrackedMonster` | Archmonster or boss saved in the player's database: game data plus `captured` |
| Captured | Capturé | `captured` | The player has captured this monster |
| Missing | Manquant | `!captured` | Not captured yet |
| Ocre progress | Progression Ocre | derived | Captured monsters, bosses included, divided by the catalogue total |
| Stones needed | Pierres à prévoir | derived | One soul stone per uncaptured monster, grouped by size |

"Derived" values are calculated, never stored.

## Names

- **Le Carnet des Douze**: the app's name, not translated.
- **Monster and zone names**: kept in French, as in the source data. Ids are built from them: lowercase, without accents, words joined by hyphens (`Cimetière d'Astrub` becomes `cimetiere-d-astrub`).
- **Duffus**: [duffus.fr](https://duffus.fr), the site the first zone list comes from.
- **DofusDB**: [dofusdb.fr](https://dofusdb.fr), the site `public/data/monsters.json` was generated from.
- **Ankama**: the publisher of Dofus. The app is not affiliated with it.
