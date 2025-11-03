import { NotificationService } from './notifications.service';
export declare class NotificationsController {
    private readonly notifications;
    private readonly logger;
    private static sentNotifications;
    constructor(notifications: NotificationService);
    subscribe(body: {
        token: string;
        topic?: string;
    }): Promise<{
        ok: boolean;
        topic: string;
    }>;
    test(body?: {
        topic?: string;
        title?: string;
        body?: string;
        data?: Record<string, string>;
    }): Promise<{
        ok: boolean;
        topic: string;
    }>;
    sendToToken(body: {
        token: string;
        title?: string;
        body?: string;
        data?: Record<string, string>;
    }): Promise<{
        ok: boolean;
    }>;
    getNotifications(): {
        notifications: {
            topic: string;
            title: string;
            body: string;
            data?: Record<string, string>;
            date: string;
        }[];
    };
}
