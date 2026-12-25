import type { FC } from 'react';
import styles from './Loader.module.scss';

export const Loader: FC = () => {
    return (
        <div role="status" className={styles.loader}>
            <span aria-hidden="true" className={styles.spinner} />
            Chargement…
        </div>
    );
};
