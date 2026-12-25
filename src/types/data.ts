import { Data } from 'effect';

export class LoadDataError extends Data.TaggedError('LoadDataError')<{ cause: unknown }> {}

export class DatabaseError extends Data.TaggedError('DatabaseError')<{ cause: unknown }> {}
