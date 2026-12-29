import type { FC } from 'react';
import ProgressBar from '@/components/indicator/ProgressBar.tsx';
import ProgressCounter from '@/components/indicator/ProgressCounter.tsx';
import type { TrackedMonster } from '@/domains/monster/types/monster.ts';
import styles from './MonsterProgression.module.scss';

type Props = {
    allMonsters: TrackedMonster[];
};

const countCaptured = (monsters: TrackedMonster[]) => monsters.filter(({ captured }) => captured).length;

const MonsterProgression: FC<Props> = ({ allMonsters }) => {
    const { archmonster: archmonsters = [], boss: bosses = [] } = Object.groupBy(allMonsters, ({ type }) => type);

    return (
        <div className={styles.container}>
            <ProgressBar label="Monstres capturés" value={countCaptured(allMonsters)} maxValue={allMonsters.length} />
            <div className={styles.counters}>
                <ProgressCounter
                    icon="quest"
                    label="Total"
                    value={countCaptured(allMonsters)}
                    maxValue={allMonsters.length}
                />
                <ProgressCounter
                    icon="monster"
                    label="Archimonstres"
                    value={countCaptured(archmonsters)}
                    maxValue={archmonsters.length}
                />
                <ProgressCounter
                    icon="dungeon"
                    label="Gardiens"
                    value={countCaptured(bosses)}
                    maxValue={bosses.length}
                />
            </div>
        </div>
    );
};

export default MonsterProgression;
