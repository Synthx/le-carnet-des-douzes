import { eq, useLiveQuery } from '@tanstack/react-db';
import type { FC } from 'react';
import { PageHeading } from '@/components/PageHeading.tsx';
import { MonsterGrid } from '@/domains/monster/components/MonsterGrid.tsx';
import { monsterCollection } from '@/domains/monster/services/monster.ts';
import { soulStoneCollection } from '@/domains/monster/services/soul-stone.ts';
import styles from './ArchmonstersPage.module.scss';

export const ArchmonstersPage: FC = () => {
    const { data: monsters, isLoading } = useLiveQuery({
        query: (q) =>
            q
                .from({ monster: monsterCollection })
                .innerJoin({ stone: soulStoneCollection }, ({ monster, stone }) => eq(monster.soulStone, stone.id))
                .orderBy(({ monster }) => monster.name, { stringSort: 'locale', locale: 'fr' })
                .select(({ monster, stone }) => ({ monster, soulStoneName: stone.name })),
    });

    return (
        <>
            <title>Monstres · Le Carnet des Douze</title>
            <PageHeading title="Monstres" subtitle="Note tes captures, prépare tes pierres." />
            {!isLoading && monsters.length === 0 && (
                <p role="alert" className={styles.empty}>
                    Les monstres n’ont pas pu être chargés. Recharge la page pour réessayer.
                </p>
            )}
            {!isLoading && monsters.length > 0 && <MonsterGrid monsters={monsters} />}
        </>
    );
};
