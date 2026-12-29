import { z } from 'zod';

export const monsterTypeSchema = z.enum(['archmonster', 'boss']);
export type MonsterType = z.infer<typeof monsterTypeSchema>;

export const monsterSchema = z.object({
    id: z.string().min(1),
    type: monsterTypeSchema,
    name: z.string().min(1),
    step: z.int().min(1),
    minLevel: z.int().min(1),
    maxLevel: z.int().min(1),
    zoneIds: z.array(z.string().min(1)),
    captured: z.boolean().default(false),
});
export type Monster = z.infer<typeof monsterSchema>;
