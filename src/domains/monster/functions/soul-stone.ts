import type { SoulStone } from '@/domains/monster/types/soul-stone.ts';
import type { Optional } from '@/types/optional.ts';

export const findSmallestSoulStoneFor = (soulStones: SoulStone[], monsterMaxLevel: number): Optional<SoulStone> =>
    soulStones
        .filter(({ maxLevel }) => maxLevel >= monsterMaxLevel)
        .sort((a, b) => a.maxLevel - b.maxLevel)
        .at(0);
