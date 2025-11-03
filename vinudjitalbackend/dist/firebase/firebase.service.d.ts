import { ConfigService } from '@nestjs/config';
export declare class FirebaseService {
    private readonly config;
    private readonly logger;
    constructor(config: ConfigService);
    private init;
    subscribeToTopic(token: string, topic: string): Promise<void>;
    sendToTopic(topic: string, title: string, body: string, data?: Record<string, string>): Promise<void>;
    sendToToken(token: string, title: string, body: string, data?: Record<string, string>): Promise<void>;
}
