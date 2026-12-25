import { type FC, useMemo } from 'react';
import styles from './ProgressBar.module.scss';

type Props = {
    label: string;
    value: number;
    maxValue: number;
};

const ProgressBar: FC<Props> = ({ label, value, maxValue = 100 }) => {
    const progress = useMemo(() => {
        return maxValue > 0 ? Math.floor((value / maxValue) * 100) : 0;
    }, [value, maxValue]);

    return (
        <div className={styles.container}>
            <div
                className={styles.bar}
                role="progressbar"
                aria-label={label}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progress}
                aria-valuetext={`${value} sur ${maxValue}, ${progress} %`}
            >
                <div className={styles.barFill} style={{ width: `${progress}%` }}></div>
            </div>
            <div className={styles.progress} aria-hidden="true">
                {progress}%
            </div>
        </div>
    );
};

export default ProgressBar;
