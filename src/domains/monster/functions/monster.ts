import type { MonsterFilter } from '@/domains/monster/types/monster-filter.ts';
import type { Monster } from '@/domains/monster/types/monster.ts';

export const normalizeForSearch = (text: string): string =>
    text
        .normalize('NFD')
        .replace(/\p{Diacritic}/gu, '')
        .replaceAll('’', "'")
        .toLowerCase()
        .trim();

export const filterMonsters = (monsters: Monster[], { name = '', type, captured }: MonsterFilter): Monster[] => {
    const search = normalizeForSearch(name);

    return monsters.filter(
        (monster) =>
            (type === undefined || monster.type === type) &&
            (captured === undefined || monster.captured === captured) &&
            normalizeForSearch(monster.name).includes(search),
    );
};
