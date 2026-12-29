import type { FC } from 'react';
import { useNotification } from '@/contexts/notification.ts';
import { monsterService } from '@/domains/monster/services/monster.ts';
import type { Monster } from '@/domains/monster/types/monster.ts';
import type { SoulStone } from '@/domains/monster/types/soul-stone.ts';
import type { Optional } from '@/types/optional.ts';
import MonsterCard from './MonsterCard.tsx';
import styles from './MonsterGrid.module.scss';

type Props = {
    monsters: {
        monster: Monster;
        soulStone: Optional<SoulStone>;
    }[];
};

const MonsterGrid: FC<Props> = ({ monsters }) => {
    const { push, dismiss } = useNotification();

    const saveCaptured = async ({ id, name }: Monster, captured: boolean) => {
        const failureKey = `capture-${id}`;
        dismiss(failureKey);

        const result = await monsterService.setCaptured(id, captured);
        if (!result.ok) {
            console.error(result.error);
            push({
                key: failureKey,
                type: 'error',
                message: `La modification de ${name} n’a pas pu être enregistrée. Réessaie.`,
            });
        }
    };

    return (
        <ul className={styles.grid}>
            {monsters.map(({ monster, soulStone }) => (
                <li key={monster.id} className={styles.item}>
                    <MonsterCard
                        monster={monster}
                        soulStone={soulStone}
                        active={monster.captured}
                        onTap={() => void saveCaptured(monster, !monster.captured)}
                    />
                </li>
            ))}
        </ul>
    );
};

export default MonsterGrid;
