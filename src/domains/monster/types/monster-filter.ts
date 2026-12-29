import type { Monster } from '@/domains/monster/types/monster.ts';

export type MonsterFilter = Partial<Pick<Monster, 'name' | 'type' | 'captured'>>;
