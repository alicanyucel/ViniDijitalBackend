import { NotificationService } from './notifications.service';
export declare class NotificationsController {
    private readonly notifications;
    constructor(notifications: NotificationService);
    subscribe(body: {
        token: string;
        topic?: string;
    }): Promise<{
        ok: boolean;
        topic: string;
    }>;
}
