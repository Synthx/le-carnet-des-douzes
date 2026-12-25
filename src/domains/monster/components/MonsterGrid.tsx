import { Effect } from 'effect';
import { type FC, useState } from 'react';
import { monsterService } from '@/domains/monster/services/monster.ts';
import type { TrackedMonster } from '@/domains/monster/types/monster.ts';
import { MonsterCard } from './MonsterCard.tsx';
import styles from './MonsterGrid.module.scss';

type Props = {
    /** Monsters to show, in display order. */
    monsters: {
        monster: TrackedMonster;
        /** French name of the monster's soul stone, from `SoulStone.name`. */
        soulStoneName: string;
    }[];
};

/** Grid of monster cards that saves the captures. */
export const MonsterGrid: FC<Props> = ({ monsters }) => {
    const [saveError, setSaveError] = useState<string>();

    const saveCaptured = ({ id, name }: TrackedMonster, captured: boolean) => {
        setSaveError(undefined);
        Effect.runFork(
            monsterService.setCaptured(id, captured).pipe(
                Effect.catch((error) =>
                    Effect.andThen(
                        Effect.logError(error),
                        Effect.sync(() =>
                            setSaveError(`La modification de ${name} n’a pas pu être enregistrée. Réessaie.`),
                        ),
                    ),
                ),
            ),
        );
    };

    return (
        <>
            <ul className={styles.grid}>
                {monsters.map(({ monster, soulStoneName }) => (
                    <li key={monster.id} className={styles.item}>
                        <MonsterCard
                            monster={monster}
                            soulStoneName={soulStoneName}
                            active={monster.captured}
                            onTap={() => saveCaptured(monster, !monster.captured)}
                        />
                    </li>
                ))}
            </ul>
            {saveError && (
                <p role="alert" className={styles.saveError}>
                    {saveError}
                </p>
            )}
        </>
    );
};
