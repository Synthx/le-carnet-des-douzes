import { type FC, type PropsWithChildren, useState } from 'react';
import { NotificationContext, type Notifications } from '@/contexts/notification.ts';
import styles from './NotificationProvider.module.scss';

type Notification = {
    failureKey: string;
    message: string;
};

export const NotificationProvider: FC<PropsWithChildren> = ({ children }) => {
    const [notifications, setNotifications] = useState<Notification[]>([]);

    const dismiss: Notifications['dismiss'] = (failureKey) => {
        setNotifications((current) => current.filter((notification) => notification.failureKey !== failureKey));
    };

    const notifyError: Notifications['notifyError'] = (failureKey, message) => {
        setNotifications((current) => [
            ...current.filter((notification) => notification.failureKey !== failureKey),
            { failureKey, message },
        ]);
    };

    return (
        <NotificationContext value={{ notifyError, dismiss }}>
            {children}
            {notifications.length > 0 && (
                <section aria-label="Notifications" className={styles.notifications}>
                    {notifications.map(({ failureKey, message }) => (
                        <div key={failureKey} className={styles.toast}>
                            <p role="alert" className={styles.message}>
                                {message}
                            </p>
                            <button type="button" className={styles.close} onClick={() => dismiss(failureKey)}>
                                Fermer
                            </button>
                        </div>
                    ))}
                </section>
            )}
        </NotificationContext>
    );
};
