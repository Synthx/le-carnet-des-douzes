import { createCollection, indexedDBCollectionOptions } from '@tanstack/react-db';
import { findAllData, insertMissingData, loadData } from '@/functions/data.ts';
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

const load = (signal?: AbortSignal) => loadData('/data/soul-stones.json', SoulStone, signal);

const findAll = () => findAllData(soulStoneCollection);

const sync = (signal?: AbortSignal) => insertMissingData(load, soulStoneCollection, signal);

export const soulStoneService = { load, findAll, sync };
