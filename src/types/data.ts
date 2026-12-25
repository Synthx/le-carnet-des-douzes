export class LoadDataError extends Error {
    override readonly name = 'LoadDataError';

    constructor(cause: unknown) {
        super('The data could not be loaded', { cause });
    }
}

export class DatabaseError extends Error {
    override readonly name = 'DatabaseError';

    constructor(cause: unknown) {
        super('The local database operation failed', { cause });
    }
}
