import { z } from 'zod';

export const SoulStoneSize = z.enum(['small', 'medium', 'large', 'huge']);
export type SoulStoneSize = z.infer<typeof SoulStoneSize>;

export const SoulStone = z.object({
    id: SoulStoneSize,
    name: z.string().min(1),
    maxLevel: z.int().min(1),
});
export type SoulStone = z.infer<typeof SoulStone>;
