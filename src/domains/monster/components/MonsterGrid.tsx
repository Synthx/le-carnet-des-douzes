import type { FC } from 'react';
import { useNotification } from '@/contexts/notification.ts';
import { monsterService } from '@/domains/monster/services/monster.ts';
import type { TrackedMonster } from '@/domains/monster/types/monster.ts';
import MonsterCard from './MonsterCard.tsx';
import styles from './MonsterGrid.module.scss';

type Props = {
    monsters: {
        monster: TrackedMonster;
        soulStoneName: string;
    }[];
};

const MonsterGrid: FC<Props> = ({ monsters }) => {
    const { notifyError, dismiss } = useNotification();

    const saveCaptured = async ({ id, name }: TrackedMonster, captured: boolean) => {
        const failureKey = `capture-${id}`;
        dismiss(failureKey);

        const result = await monsterService.setCaptured(id, captured);
        if (!result.ok) {
            console.error(result.error);
            notifyError(failureKey, `La modification de ${name} n’a pas pu être enregistrée. Réessaie.`);
        }
    };

    return (
        <ul className={styles.grid}>
            {monsters.map(({ monster, soulStoneName }) => (
                <li key={monster.id} className={styles.item}>
                    <MonsterCard
                        monster={monster}
                        soulStoneName={soulStoneName}
                        active={monster.captured}
                        onTap={() => void saveCaptured(monster, !monster.captured)}
                    />
                </li>
            ))}
        </ul>
    );
};

export default MonsterGrid;
