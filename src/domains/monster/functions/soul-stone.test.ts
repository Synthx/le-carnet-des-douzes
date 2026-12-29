import { describe, expect, it } from 'vitest';
import { findSmallestSoulStoneFor } from '@/domains/monster/functions/soul-stone.ts';
import type { SoulStone } from '@/domains/monster/types/soul-stone.ts';

const small: SoulStone = { id: 'small', name: 'Small', maxLevel: 10 };
const medium: SoulStone = { id: 'medium', name: 'Medium', maxLevel: 20 };
const large: SoulStone = { id: 'large', name: 'Large', maxLevel: 30 };
const soulStones = [large, small, medium];

describe('findSmallestSoulStoneFor', () => {
    it.each([
        ['below the smallest maximum level', 1, small],
        ['equal to a maximum level', 10, small],
        ['just above a maximum level', 11, medium],
        ['equal to the largest maximum level', 30, large],
    ])('finds the smallest sufficient stone for a level %s', (_, level, expected) => {
        expect(findSmallestSoulStoneFor(soulStones, level)).toEqual(expected);
    });

    it('returns undefined when no stone is large enough', () => {
        expect(findSmallestSoulStoneFor(soulStones, 31)).toBeUndefined();
    });

    it('returns undefined without soul stones', () => {
        expect(findSmallestSoulStoneFor([], 1)).toBeUndefined();
    });

    it('does not reorder the given soul stones', () => {
        const given = [large, small, medium];

        findSmallestSoulStoneFor(given, 1);

        expect(given).toEqual([large, small, medium]);
    });
});
