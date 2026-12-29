import type { FC } from 'react';
import clsx from 'clsx';
import styles from './Icon.module.scss';
import type { IconName, IconSize } from '@/types/icon.ts';

type Props = {
    name: IconName;
    size?: IconSize;
    className?: string;
};

const Icon: FC<Props> = ({ name, size = 'm', className }) => {
    return <span aria-hidden="true" className={clsx(styles.icon, className)} data-icon={name} data-size={size} />;
};

export default Icon;
