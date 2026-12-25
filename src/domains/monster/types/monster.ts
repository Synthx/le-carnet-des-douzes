import { z } from 'zod';
import { SoulStoneSize } from './soul-stone.ts';

export const monsterTypeSchema = z.enum(['archmonster', 'boss']);
export type MonsterType = z.infer<typeof monsterTypeSchema>;

export const monsterSchema = z.object({
    id: z.string().min(1),
    type: monsterTypeSchema,
    name: z.string().min(1),
    step: z.int().min(1),
    minLevel: z.int().min(1),
    maxLevel: z.int().min(1),
    soulStone: SoulStoneSize,
    zoneIds: z.array(z.string().min(1)),
});
export type Monster = z.infer<typeof monsterSchema>;

export const trackedMonsterSchema = monsterSchema.extend({ captured: z.boolean().default(false) });
export type TrackedMonster = z.infer<typeof trackedMonsterSchema>;
