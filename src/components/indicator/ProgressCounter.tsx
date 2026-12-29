import type { FC } from 'react';
import Icon from '../Icon.tsx';
import styles from './ProgressCounter.module.scss';
import type { IconName } from '@/types/icon.ts';

type Props = {
    icon?: IconName;
    label: string;
    value: number;
    maxValue: number;
};

const ProgressCounter: FC<Props> = ({ icon, label, value, maxValue }) => {
    return (
        <div className={styles.container}>
            {icon && <Icon name={icon} size="l" />}
            <div className={styles.counter}>
                <p className={styles.label}>{label}</p>
                <p className={styles.value}>
                    <span>{value}</span> / {maxValue}
                </p>
            </div>
        </div>
    );
};

export default ProgressCounter;
