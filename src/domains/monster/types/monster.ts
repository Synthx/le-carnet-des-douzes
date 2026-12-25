import { z } from 'zod';
import { SoulStoneSize } from './soul-stone.ts';

export const monsterTypeSchema = z.enum(['archmonster', 'boss']);
export type MonsterType = z.infer<typeof monsterTypeSchema>;

/** Monster to capture for the Dofus Ocre quest. */
export const monsterSchema = z.object({
    id: z.string().min(1),
    type: monsterTypeSchema,
    name: z.string().min(1),
    step: z.int().min(1),
    minLevel: z.int().min(1),
    maxLevel: z.int().min(1),
    /** Smallest soul stone able to hold the monster, based on `maxLevel`. Reference to `SoulStone.id`. */
    soulStone: SoulStoneSize,
    /** References to `Zone.id`. */
    zoneIds: z.array(z.string().min(1)),
});
export type Monster = z.infer<typeof monsterSchema>;

export const trackedMonsterSchema = monsterSchema.extend({ captured: z.boolean().default(false) });
export type TrackedMonster = z.infer<typeof trackedMonsterSchema>;
