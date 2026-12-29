import { useLiveQuery } from '@tanstack/react-db';
import type { FC } from 'react';
import PageHeading from '@/components/layout/PageHeading.tsx';
import MonsterGrid from '@/domains/monster/components/MonsterGrid.tsx';
import MonsterProgression from '@/domains/monster/components/MonsterProgression.tsx';
import { findSmallestSoulStoneFor } from '@/domains/monster/functions/soul-stone.ts';
import { monsterCollection } from '@/domains/monster/services/monster.ts';
import { soulStoneCollection } from '@/domains/monster/services/soul-stone.ts';
import styles from './ArchmonstersPage.module.scss';

const ArchmonstersPage: FC = () => {
    const { data: monsters, isLoading: areMonstersLoading } = useLiveQuery({
        query: (q) =>
            q
                .from({ monster: monsterCollection })
                .orderBy(({ monster }) => monster.name, { stringSort: 'locale', locale: 'fr' }),
    });
    const { data: soulStones, isLoading: areSoulStonesLoading } = useLiveQuery(soulStoneCollection);
    const isLoading = areMonstersLoading || areSoulStonesLoading;

    return (
        <>
            <title>Archimonstres / Le Carnet des Douze</title>
            <PageHeading
                title="Archimonstres"
                subtitle="Suis ta progression pour la quête du Dofus Ocre en renseignant tes archimonstres et boss capturés."
            />
            {!isLoading && monsters.length === 0 && (
                <p role="alert" className={styles.empty}>
                    Les monstres n’ont pas pu être chargés. Recharge la page pour réessayer.
                </p>
            )}
            {!isLoading && monsters.length > 0 && (
                <>
                    <MonsterProgression allMonsters={monsters} />
                    <MonsterGrid
                        monsters={monsters.map((monster) => ({
                            monster,
                            soulStone: findSmallestSoulStoneFor(soulStones, monster.maxLevel),
                        }))}
                    />
                </>
            )}
        </>
    );
};

export default ArchmonstersPage;
