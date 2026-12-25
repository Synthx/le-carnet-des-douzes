import { createCollection, indexedDBCollectionOptions } from '@tanstack/react-db';
import { findAllData, loadData, syncData } from '@/functions/data.ts';
import { database } from '@/services/database.ts';
import { SoulStone } from '@/domains/monster/types/soul-stone.ts';

export const soulStoneCollection = createCollection(
    indexedDBCollectionOptions({
        db: database,
        name: 'soulStones',
        schema: SoulStone,
        getKey: (soulStone) => soulStone.id,
    }),
);

/** Loads and validates the soul stone sizes. */
const load = loadData('/data/soul-stones.json', SoulStone);

/** Returns every saved soul stone, once the local database has been read. */
const findAll = findAllData(soulStoneCollection);

/** Adds the soul stones missing from the local database. Saved soul stones are never changed. */
const sync = syncData(load, soulStoneCollection);

export const soulStoneService = { load, findAll, sync };
