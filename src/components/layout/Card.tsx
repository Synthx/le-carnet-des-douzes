import type { FC, PropsWithChildren } from 'react';
import styles from './Card.module.scss';
import clsx from 'clsx';

type Props = PropsWithChildren<{
    active?: boolean;
    className?: string;
    onTap?: () => void;
}>;

const Card: FC<Props> = ({ active, className, onTap, children }) => {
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

export default Card;
