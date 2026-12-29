import { type FC, type PropsWithChildren, useState } from 'react';
import type { Notification, NotificationContextType } from '@/types/notification.ts';
import { NotificationContext } from '@/contexts/notification.ts';
import Toast from '@/components/overlay/Toast.tsx';

const NotificationProvider: FC<PropsWithChildren> = ({ children }) => {
    const [notifications, setNotifications] = useState<Notification[]>([]);

    const dismiss: NotificationContextType['dismiss'] = (failureKey) => {
        setNotifications((current) => current.filter((notification) => notification.key !== failureKey));
    };

    const push: NotificationContextType['push'] = (notification) => {
        setNotifications((current) => [...current.filter((n) => n.key !== notification.key), notification]);
    };

    return (
        <NotificationContext value={{ push, dismiss }}>
            {children}
            {notifications.length > 0 && (
                <section aria-label="Notifications" className="notifications">
                    {notifications.map((notification) => (
                        <Toast
                            key={notification.key}
                            notification={notification}
                            onClose={() => dismiss(notification.key)}
                        />
                    ))}
                </section>
            )}
        </NotificationContext>
    );
};

export default NotificationProvider;
