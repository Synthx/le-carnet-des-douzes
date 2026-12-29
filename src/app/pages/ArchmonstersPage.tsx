import { eq, useLiveQuery } from '@tanstack/react-db';
import type { FC } from 'react';
import PageHeading from '@/components/layout/PageHeading.tsx';
import MonsterGrid from '@/domains/monster/components/MonsterGrid.tsx';
import MonsterProgression from '@/domains/monster/components/MonsterProgression.tsx';
import { monsterCollection } from '@/domains/monster/services/monster.ts';
import { soulStoneCollection } from '@/domains/monster/services/soul-stone.ts';
import styles from './ArchmonstersPage.module.scss';

const ArchmonstersPage: FC = () => {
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
                    <MonsterProgression allMonsters={monsters.map(({ monster }) => monster)} />
                    <MonsterGrid monsters={monsters} />
                </>
            )}
        </>
    );
};

export default ArchmonstersPage;
