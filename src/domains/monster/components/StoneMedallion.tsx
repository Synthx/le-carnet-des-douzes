import type { FC } from 'react';
import type { SoulStoneSize } from '@/domains/monster/types/soul-stone.ts';
import styles from './StoneMedallion.module.scss';

type Props = {
    size: SoulStoneSize;
    /** The stone takes the color of its size once the monster is captured, and stays grey until then. */
    captured: boolean;
};

/** Decorative: the size and the capture must also be written next to it. */
export const StoneMedallion: FC<Props> = ({ size, captured }) => {
    return (
        <svg
            aria-hidden="true"
            width="84"
            height="84"
            viewBox="0 0 84 84"
            className={styles.medallion}
            data-stone={captured ? size : undefined}
        >
            <circle cx="42" cy="42" r="39" strokeWidth="1.5" strokeDasharray="14 5" className={styles.disc} />
            <circle cx="42" cy="42" r="32" fill="none" className={styles.ring} />
            <path d="M42 18 L55 31 L51 55 L42 65 L33 55 L29 31 Z" className={styles.dark} />
            <path d="M42 18 L55 31 L42 37 Z" className={styles.light} />
            <path d="M42 37 L55 31 L51 55 L42 65 Z" className={styles.mid} />
        </svg>
    );
};
