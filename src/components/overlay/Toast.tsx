import { type FC, useEffect, useEffectEvent } from 'react';
import styles from './Toast.module.scss';
import type { Notification, NotificationType } from '@/types/notification.ts';

type Props = {
    notification: Notification;
    onClose: () => void;
};

const AUTO_DISMISS_DELAY_MS = 5000;

const LABELS: Record<NotificationType, string> = {
    success: 'Succès',
    error: 'Erreur',
};

const Toast: FC<Props> = ({ notification, onClose }) => {
    const { type, message } = notification;

    const close = useEffectEvent(() => onClose());

    useEffect(() => {
        const timeout = setTimeout(() => close(), AUTO_DISMISS_DELAY_MS);

        return () => clearTimeout(timeout);
    }, []);

    return (
        <div className={styles.toast} data-type={type}>
            <p role={type === 'error' ? 'alert' : 'status'} className={styles.message}>
                <strong className={styles.label}>{LABELS[type]}</strong>
                {message}
            </p>
            <button type="button" className={styles.close} onClick={onClose}>
                Fermer
            </button>
        </div>
    );
};

export default Toast;
