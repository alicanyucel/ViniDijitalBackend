import { OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NotificationService } from '../notifications/notifications.service';
export declare class BlockchainListenerService implements OnModuleInit {
    private readonly config;
    private readonly notifications;
    private readonly logger;
    constructor(config: ConfigService, notifications: NotificationService);
    onModuleInit(): Promise<void>;
}
