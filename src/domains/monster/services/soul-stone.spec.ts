import 'fake-indexeddb/auto';
import { Effect } from 'effect';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LoadDataError } from '@/types/data.ts';
import type { SoulStone } from '@/domains/monster/types/soul-stone.ts';
import { soulStoneCollection, soulStoneService } from './soul-stone.ts';

const small: SoulStone = { id: 'small', name: 'Petite', maxLevel: 50 };
const medium: SoulStone = { id: 'medium', name: 'Moyenne', maxLevel: 100 };

const serve = (data: unknown): void => {
    vi.stubGlobal(
        'fetch',
        vi.fn((url: string) =>
            Promise.resolve(
                url === '/data/soul-stones.json' ? Response.json(data) : new Response(null, { status: 404 }),
            ),
        ),
    );
};

describe('soulStoneService.findAll', () => {
    it('returns every saved soul stone', async () => {
        await soulStoneCollection.preload();
        await soulStoneCollection.utils.importData([small, medium]);

        const soulStones = await Effect.runPromise(soulStoneService.findAll);
        expect(soulStones).toHaveLength(2);
        expect(soulStones).toEqual(
            expect.arrayContaining([expect.objectContaining(small), expect.objectContaining(medium)]),
        );

        await soulStoneCollection.utils.clearObjectStore();
    });
});

describe('soulStoneService.sync', () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it('adds only the missing soul stones', async () => {
        serve([small]);
        await Effect.runPromise(soulStoneService.sync);
        serve([{ ...small, name: 'new' }, medium]);
        await Effect.runPromise(soulStoneService.sync);

        const saved = await soulStoneCollection.utils.exportData();
        expect(saved).toHaveLength(2);
        expect(saved).toEqual(expect.arrayContaining([small, medium]));
    });

    it('leaves the saved soul stones untouched when the game data is invalid', async () => {
        serve([small]);
        await Effect.runPromise(soulStoneService.sync);
        const before = await soulStoneCollection.utils.exportData();
        serve([{ id: 'huge', name: 'Énorme', maxLevel: 0 }]);

        expect(await Effect.runPromise(Effect.flip(soulStoneService.sync))).toBeInstanceOf(LoadDataError);
        expect(await soulStoneCollection.utils.exportData()).toEqual(before);
    });
});
