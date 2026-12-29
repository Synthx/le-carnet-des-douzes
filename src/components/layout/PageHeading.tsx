import type { FC } from 'react';
import styles from './PageHeading.module.scss';

type Props = {
    title: string;
    subtitle: string;
};

const PageHeading: FC<Props> = ({ title, subtitle }) => {
    return (
        <>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.subtitle}>{subtitle}</p>
        </>
    );
};

export default PageHeading;
