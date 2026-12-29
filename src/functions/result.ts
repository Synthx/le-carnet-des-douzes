import type { Optional } from '@/types/optional.ts';
import type { Err, Ok, Result } from '@/types/result.ts';

export function ok(): Ok<void>;
export function ok<T>(value: T): Ok<T>;
export function ok<T>(value?: T): Ok<Optional<T>> {
    return { ok: true, value };
}

export const err = <E extends Error>(error: E): Err<E> => ({ ok: false, error });

export const toError = (cause: unknown): Error =>
    cause instanceof Error ? cause : new Error('Unknown error', { cause });

type SyncOnly<T> = T extends PromiseLike<unknown> ? never : T;

export const attempt = <T, E extends Error>(
    supplier: () => SyncOnly<T>,
    mapper: (cause: unknown) => E,
): Result<SyncOnly<T>, E> => {
    try {
        return ok(supplier());
    } catch (cause) {
        return err(mapper(cause));
    }
};

export const attemptAsync = async <T, E extends Error>(
    supplier: () => Promise<T>,
    mapper: (cause: unknown) => E,
): Promise<Result<T, E>> => {
    try {
        return ok(await supplier());
    } catch (cause) {
        return err(mapper(cause));
    }
};
