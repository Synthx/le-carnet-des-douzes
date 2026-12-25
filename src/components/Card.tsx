import type { FC, PropsWithChildren } from 'react';
import styles from './Card.module.scss';
import clsx from 'clsx';

type Props = PropsWithChildren<{
    /** Highlights the card and marks its button as pressed. The parent decides what it means. */
    active?: boolean;
    className?: string;
    onTap?: () => void;
}>;

/** Card that toggles when pressed anywhere. */
export const Card: FC<Props> = ({ active, className, onTap, children }) => {
    return (
        <button
            type="button"
            aria-pressed={active}
            onClick={onTap}
            className={clsx(styles.card, className)}
            data-active={active}
        >
            {children}
        </button>
    );
};
