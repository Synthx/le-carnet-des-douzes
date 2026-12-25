import 'fake-indexeddb/auto';
import { Effect } from 'effect';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DatabaseError, LoadDataError } from '@/types/data.ts';
import type { Monster } from '@/domains/monster/types/monster.ts';
import { monsterCollection, monsterService } from './monster.ts';

const monster = (id: string): Monster => ({
    id,
    type: 'archmonster',
    name: id,
    step: 1,
    minLevel: 1,
    maxLevel: 10,
    soulStone: 'small',
    zoneIds: [],
});

const files: Record<string, unknown> = {
    '/data/monsters.json': [monster('a'), monster('b')],
};

const serveCatalogue = (url: string): Promise<Response> =>
    Promise.resolve(url in files ? Response.json(files[url]) : new Response(null, { status: 404 }));

describe('monsterService.findAll', () => {
    it('returns every saved monster', async () => {
        const saved = [
            { ...monster('a'), captured: true },
            { ...monster('b'), captured: false },
        ];
        await monsterCollection.preload();
        await monsterCollection.utils.importData(saved);

        expect(await Effect.runPromise(monsterService.findAll)).toMatchObject(saved);

        await monsterCollection.utils.clearObjectStore();
    });
});

describe('monsterService.setCaptured', () => {
    it('saves the capture, then clears it', async () => {
        await monsterCollection.preload();
        await monsterCollection.utils.importData([{ ...monster('a'), captured: false }]);

        await Effect.runPromise(monsterService.setCaptured('a', true));
        expect(await monsterCollection.utils.exportData()).toEqual([{ ...monster('a'), captured: true }]);

        await Effect.runPromise(monsterService.setCaptured('a', false));
        expect(await monsterCollection.utils.exportData()).toEqual([{ ...monster('a'), captured: false }]);

        await monsterCollection.utils.clearObjectStore();
    });

    it('fails when the monster is not saved', async () => {
        const error = await Effect.runPromise(Effect.flip(monsterService.setCaptured('unknown', true)));

        expect(error).toBeInstanceOf(DatabaseError);
    });
});

describe('monsterService.sync', () => {
    beforeEach(() => {
        vi.stubGlobal('fetch', vi.fn(serveCatalogue));
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it('saves the catalogue, then adds only the missing monsters', async () => {
        await Effect.runPromise(monsterService.sync);
        expect(monsterCollection.toArray).toMatchObject([
            { ...monster('a'), captured: false },
            { ...monster('b'), captured: false },
        ]);

        await monsterCollection.update('a', (draft) => {
            draft.captured = true;
        }).isPersisted.promise;
        // Nothing is missing.
        await Effect.runPromise(monsterService.sync);

        const updated = [{ ...monster('a'), name: 'new' }, monster('b'), monster('c')];
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json(updated)));
        await Effect.runPromise(monsterService.sync);

        const expected = [
            { ...monster('a'), captured: true },
            { ...monster('b'), captured: false },
            { ...monster('c'), captured: false },
        ];
        expect(await monsterCollection.utils.exportData()).toEqual(expected);
        expect(monsterCollection.toArray).toMatchObject(expected);
    });

    it('leaves the saved monsters untouched when the catalogue cannot be loaded', async () => {
        await Effect.runPromise(monsterService.sync);
        const before = await monsterCollection.utils.exportData();
        vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(null, { status: 500 })));

        expect(await Effect.runPromise(Effect.flip(monsterService.sync))).toBeInstanceOf(LoadDataError);
        expect(await monsterCollection.utils.exportData()).toEqual(before);
    });
});
