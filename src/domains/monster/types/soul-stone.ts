import { z } from 'zod';

export const SoulStoneSize = z.enum(['small', 'medium', 'large', 'huge']);
export type SoulStoneSize = z.infer<typeof SoulStoneSize>;

/** Item used to capture a monster. */
export const SoulStone = z.object({
    id: SoulStoneSize,
    name: z.string().min(1),
    /** Highest monster level the stone can hold. */
    maxLevel: z.int().min(1),
});
export type SoulStone = z.infer<typeof SoulStone>;
