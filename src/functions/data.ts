import type { Collection, UtilsRecord } from '@tanstack/react-db';
import { Effect } from 'effect';
import { z } from 'zod';
import { http } from '@/services/http.ts';
import { DatabaseError, LoadDataError } from '@/types/data.ts';

/** Loads a JSON list and validates each item with the schema. */
export const loadData = <T extends z.ZodType>(url: string, schema: T) =>
    Effect.tryPromise({
        try: async (signal) => {
            const data = await http.get(url, signal);

            return z.array(schema).parse(data);
        },
        catch: (cause) => new LoadDataError({ cause }),
    });

/** Returns every saved item, once the local database has been read. */
export const findAllData = <
    T extends object,
    TKey extends string | number,
    TUtils extends UtilsRecord,
    TSchema extends z.ZodType,
    TInsert extends object,
>(
    collection: Collection<T, TKey, TUtils, TSchema, TInsert>,
) =>
    Effect.tryPromise({
        try: () => collection.toArrayWhenReady(),
        catch: (cause) => new DatabaseError({ cause }),
    });

/** Adds the loaded items missing from the local database. Saved items are never changed. */
export const syncData = <
    T extends { id: TKey },
    TKey extends string | number,
    TUtils extends UtilsRecord,
    TSchema extends z.ZodType,
    TInsert extends { id: TKey },
>(
    load: Effect.Effect<TInsert[], LoadDataError>,
    collection: Collection<T, TKey, TUtils, TSchema, TInsert>,
) =>
    Effect.gen(function* () {
        const [loaded, saved] = yield* Effect.all([load, findAllData(collection)], {
            concurrency: 'unbounded',
        });

        const savedIds = new Set(saved.map(({ id }) => id));
        const missing = loaded.filter(({ id }) => !savedIds.has(id));

        yield* Effect.tryPromise({
            try: () => collection.insert(missing).isPersisted.promise,
            catch: (cause) => new DatabaseError({ cause }),
        });
    });
