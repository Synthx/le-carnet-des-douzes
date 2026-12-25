import type { FC } from 'react';
import { Card } from '@/components/Card.tsx';
import { Image } from '@/components/Image.tsx';
import type { TrackedMonster } from '@/domains/monster/types/monster.ts';
import styles from './MonsterCard.module.scss';

type Props = {
    monster: TrackedMonster;
    /** French name of the monster's soul stone, from `SoulStone.name`. */
    soulStoneName: string;
    /** Highlights the card and marks its button as pressed. The parent decides what it means. */
    active: boolean;
    onTap: () => void;
};

export const MonsterCard: FC<Props> = ({ monster, soulStoneName, active, onTap }) => {
    const { id, type, name, step, minLevel, maxLevel } = monster;
    const level = minLevel === maxLevel ? `Niv. ${minLevel}` : `Niv. ${minLevel} à ${maxLevel}`;
    const details = [...(type === 'boss' ? ['Gardien'] : []), level, soulStoneName].join(' · ');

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
                {/* Decorative: the name is written just below. */}
                <Image src={`/images/monsters/${id}.png`} alt={monster.name} size={84} />
                <span className={styles.name}>{name}</span>
                <span className={styles.details}>{details}</span>
            </span>
        </Card>
    );
};
