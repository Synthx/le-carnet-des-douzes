import type { FC } from 'react';
import Card from '@/components/layout/Card.tsx';
import Image from '@/components/Image.tsx';
import type { Monster } from '@/domains/monster/types/monster.ts';
import type { SoulStone } from '@/domains/monster/types/soul-stone.ts';
import styles from './MonsterCard.module.scss';

type Props = {
    monster: Monster;
    soulStone?: SoulStone;
    active: boolean;
    onTap: () => void;
};

const MonsterCard: FC<Props> = ({ monster, soulStone, active, onTap }) => {
    const { id, type, name, step, minLevel, maxLevel } = monster;
    const level = minLevel === maxLevel ? `Niv. ${minLevel}` : `Niv. ${minLevel} à ${maxLevel}`;
    const details = [...(type === 'boss' ? ['Gardien'] : []), level, ...(soulStone ? [soulStone.name] : [])].join(
        ' · ',
    );

    return (
        <Card active={active} onTap={onTap}>
            <span className={styles.body}>
                <span className={styles.step}>
                    <svg
                        aria-hidden="true"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        className={styles.stepIcon}
                    >
                        <circle cx="5" cy="19" r="2.5" />
                        <circle cx="19" cy="5" r="2.5" />
                        <path d="M12 5 H8 a3.5 3.5 0 0 0 0 7 h8 a3.5 3.5 0 0 1 0 7 h-4" />
                    </svg>
                    Étape {step}
                </span>
                <Image src={`/images/monsters/${id}.png`} alt="" size={84} />
                <span className={styles.name}>{name}</span>
                <span className={styles.details}>{details}</span>
            </span>
        </Card>
    );
};

export default MonsterCard;
