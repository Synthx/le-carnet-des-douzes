import type { FC } from 'react';
import clsx from 'clsx';
import styles from './Image.module.scss';

type Props = {
    src: string;
    alt: string;
    size: number;
    className?: string;
};

/** Square image, loaded when it gets close to the screen and never cropped. */
export const Image: FC<Props> = ({ src, alt, size, className }) => {
    return (
        <div className={styles.thumbnail}>
            <img
                src={src}
                alt={alt}
                width={size}
                height={size}
                loading="lazy"
                decoding="async"
                className={clsx(styles.image, className)}
            />
        </div>
    );
};
