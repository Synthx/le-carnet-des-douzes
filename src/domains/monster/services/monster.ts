import { createCollection, indexedDBCollectionOptions } from '@tanstack/react-db';
import { DatabaseError } from '@/types/data.ts';
import { findAllData, insertMissingData, loadData } from '@/functions/data.ts';
import { attemptAsync } from '@/functions/result.ts';
import { database } from '@/services/database.ts';
import type { Result } from '@/types/result.ts';
import { type Monster, monsterSchema, trackedMonsterSchema } from '@/domains/monster/types/monster.ts';

export const monsterCollection = createCollection(
    indexedDBCollectionOptions({
        db: database,
        name: 'monsters',
        schema: trackedMonsterSchema,
        getKey: (monster) => monster.id,
    }),
);

const load = (signal?: AbortSignal) => loadData('/data/monsters.json', monsterSchema, signal);

const findAll = () => findAllData(monsterCollection);

const sync = (signal?: AbortSignal) => insertMissingData(load, monsterCollection, signal);

const setCaptured = (id: Monster['id'], captured: boolean): Promise<Result<void, DatabaseError>> =>
    attemptAsync(
        async () => {
            await monsterCollection
                .update(id, (draft) => {
                    draft.captured = captured;
                })
                .when('settled');
        },
        (cause) => new DatabaseError(cause),
    );

export const monsterService = { load, findAll, sync, setCaptured };
