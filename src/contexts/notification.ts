import { createContext, use } from 'react';
import type { NotificationContextType } from '@/types/notification.ts';

export const NotificationContext = createContext<NotificationContextType | null>(null);

export const useNotification = (): NotificationContextType => {
    const notifications = use(NotificationContext);
    if (!notifications) {
        throw new Error('useNotification must be used within a NotificationProvider');
    }

    return notifications;
};
