import { type FC, type PropsWithChildren } from 'react';
import styles from './ProgressCounter.module.scss';

type Props = PropsWithChildren<{
    label: string;
    value: number;
    maxValue: number;
}>;

const ProgressCounter: FC<Props> = ({ label, value, maxValue, children }) => {
    return (
        <div className={styles.container}>
            {children}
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
