import type { Collection, UtilsRecord } from '@tanstack/react-db';
import { z } from 'zod';
import { attemptAsync, err } from '@/functions/result.ts';
import { http } from '@/services/http.ts';
import { DatabaseError, LoadDataError } from '@/types/data.ts';
import type { Result } from '@/types/result.ts';

export const loadData = <T extends z.ZodType>(
    url: string,
    schema: T,
    signal?: AbortSignal,
): Promise<Result<z.infer<T>[], LoadDataError>> =>
    attemptAsync(
        async () => z.array(schema).parse(await http.get(url, signal)),
        (cause) => new LoadDataError(cause),
    );

export const findAllData = <
    T extends object,
    TKey extends string | number,
    TUtils extends UtilsRecord,
    TSchema extends z.ZodType,
    TInsert extends object,
>(
    collection: Collection<T, TKey, TUtils, TSchema, TInsert>,
) =>
    attemptAsync(
        () => collection.toArrayWhenReady(),
        (cause) => new DatabaseError(cause),
    );

export const insertMissingData = async <
    T extends { id: TKey },
    TKey extends string | number,
    TUtils extends UtilsRecord,
    TSchema extends z.ZodType,
    TInsert extends { id: TKey },
>(
    load: (signal?: AbortSignal) => Promise<Result<TInsert[], LoadDataError>>,
    collection: Collection<T, TKey, TUtils, TSchema, TInsert>,
    signal?: AbortSignal,
): Promise<Result<void, LoadDataError | DatabaseError>> => {
    const [loaded, saved] = await Promise.all([load(signal), findAllData(collection)]);
    if (!loaded.ok) return loaded;
    if (!saved.ok) return saved;
    if (signal?.aborted) return err(new LoadDataError(signal.reason));

    const savedIds = new Set(saved.value.map(({ id }) => id));
    const missing = loaded.value.filter(({ id }) => !savedIds.has(id));

    return attemptAsync(
        async () => {
            await collection.insert(missing).when('settled');
        },
        (cause) => new DatabaseError(cause),
    );
};
