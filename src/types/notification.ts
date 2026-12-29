export type NotificationType = 'success' | 'error';

export type Notification = {
    key: string;
    type: NotificationType;
    message: string;
};

export type NotificationContextType = {
    push: (notification: Notification) => void;
    dismiss: (key: string) => void;
};
