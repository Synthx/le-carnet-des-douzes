import { createCollection, indexedDBCollectionOptions } from '@tanstack/react-db';
import { Effect } from 'effect';
import { DatabaseError } from '@/types/data.ts';
import { findAllData, loadData, syncData } from '@/functions/data.ts';
import { database } from '@/services/database.ts';
import { type Monster, monsterSchema, trackedMonsterSchema } from '@/domains/monster/types/monster.ts';

export const monsterCollection = createCollection(
    indexedDBCollectionOptions({
        db: database,
        name: 'monsters',
        schema: trackedMonsterSchema,
        getKey: (monster) => monster.id,
    }),
);

/** Loads and validates the monster catalogue. */
const load = loadData('/data/monsters.json', monsterSchema);

/** Returns every saved monster, once the local database has been read. */
const findAll = findAllData(monsterCollection);

/** Adds the catalogue monsters missing from the local database. Saved monsters are never changed. */
const sync = syncData(load, monsterCollection);

/** Saves whether a monster is captured. On failure, the collection returns to its previous state. */
const setCaptured = (id: Monster['id'], captured: boolean) =>
    Effect.tryPromise({
        try: () =>
            monsterCollection.update(id, (draft) => {
                draft.captured = captured;
            }).isPersisted.promise,
        catch: (cause) => new DatabaseError({ cause }),
    });

export const monsterService = { load, findAll, sync, setCaptured };
