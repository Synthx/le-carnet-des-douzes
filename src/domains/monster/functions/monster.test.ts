import { describe, expect, it } from 'vitest';
import { filterMonsters, normalizeForSearch } from '@/domains/monster/functions/monster.ts';
import type { Monster } from '@/domains/monster/types/monster.ts';

const createMonster = (monster: Pick<Monster, 'name' | 'type' | 'captured'>): Monster => ({
    id: monster.name,
    step: 1,
    minLevel: 1,
    maxLevel: 1,
    zoneIds: [],
    ...monster,
});

const capturedArchmonster = createMonster({ name: "Abrakanette l'Encapsulé", type: 'archmonster', captured: true });
const missingArchmonster = createMonster({ name: 'Archmonster B', type: 'archmonster', captured: false });
const capturedBoss = createMonster({ name: 'Boss A', type: 'boss', captured: true });
const missingBoss = createMonster({ name: 'Boss B', type: 'boss', captured: false });
const monsters = [missingBoss, capturedArchmonster, capturedBoss, missingArchmonster];

describe('normalizeForSearch', () => {
    it.each([
        ['case', 'ABraKaNeTTe', 'abrakanette'],
        ['accents', 'éÉêçèâÂîïô', 'eeeceaaiio'],
        ['decomposed accents', 'e\u0301', 'e'],
        ['typographic apostrophes', 'l’encapsule', "l'encapsule"],
        ['surrounding spaces', '  abrakanette ', 'abrakanette'],
    ])('ignores %s', (_, text, expected) => {
        expect(normalizeForSearch(text)).toBe(expected);
    });

    it('keeps inner spaces', () => {
        expect(normalizeForSearch('boss a')).toBe('boss a');
    });
});

describe('filterMonsters', () => {
    it('returns every monster in the same order without criteria', () => {
        expect(filterMonsters(monsters, {})).toEqual(monsters);
    });

    it.each(['', '   '])('ignores the blank name "%s"', (name) => {
        expect(filterMonsters(monsters, { name })).toEqual(monsters);
    });

    it('matches part of the name', () => {
        expect(filterMonsters(monsters, { name: 'kanette' })).toEqual([capturedArchmonster]);
    });

    it('normalizes both the search and the monster name', () => {
        expect(filterMonsters(monsters, { name: ' L’ENCAPSULE ' })).toEqual([capturedArchmonster]);
    });

    it('filters by type', () => {
        expect(filterMonsters(monsters, { type: 'archmonster' })).toEqual([capturedArchmonster, missingArchmonster]);
        expect(filterMonsters(monsters, { type: 'boss' })).toEqual([missingBoss, capturedBoss]);
    });

    it('filters by capture state', () => {
        expect(filterMonsters(monsters, { captured: true })).toEqual([capturedArchmonster, capturedBoss]);
        expect(filterMonsters(monsters, { captured: false })).toEqual([missingBoss, missingArchmonster]);
    });

    it('combines all criteria', () => {
        expect(filterMonsters(monsters, { name: 'b', type: 'boss', captured: false })).toEqual([missingBoss]);
    });

    it('returns an empty list when nothing matches', () => {
        expect(filterMonsters(monsters, { name: 'unknown' })).toEqual([]);
    });
});
