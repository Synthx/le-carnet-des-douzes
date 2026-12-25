import { createContext, use } from 'react';

export type Notifications = {
    notifyError: (failureKey: string, message: string) => void;
    dismiss: (failureKey: string) => void;
};

export const NotificationContext = createContext<Notifications | null>(null);

export const useNotification = (): Notifications => {
    const notifications = use(NotificationContext);
    if (!notifications) {
        throw new Error('useNotification must be used within a NotificationProvider');
    }

    return notifications;
};
