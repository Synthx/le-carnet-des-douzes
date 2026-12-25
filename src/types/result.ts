export type Ok<T> = { readonly ok: true; readonly value: T };

export type Err<E extends Error> = { readonly ok: false; readonly error: E };

export type Result<T, E extends Error = Error> = Ok<T> | Err<E>;
