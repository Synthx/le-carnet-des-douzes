import type { FC } from 'react';
import styles from './Loader.module.scss';

const Loader: FC = () => {
    return (
        <div role="status" className={styles.loader}>
            <span aria-hidden="true" className={styles.spinner} />
            Chargement…
        </div>
    );
};

export default Loader;
