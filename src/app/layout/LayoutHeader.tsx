import type { FC } from 'react';
import { NavLink } from 'react-router';
import styles from './LayoutHeader.module.scss';

const LayoutHeader: FC = () => {
    return (
        <header className={styles.header}>
            <div className={styles.brand}>
                Le Carnet des <span className={styles.accent}>Douze</span>
            </div>
            <nav aria-label="Navigation principale" className={styles.nav}>
                <NavLink to="/zones" className={styles.link}>
                    Zones
                </NavLink>
                <NavLink to="/archmonsters" className={styles.link}>
                    Monstres
                </NavLink>
            </nav>
        </header>
    );
};

export default LayoutHeader;
