import { FirebaseService } from '../firebase/firebase.service';
export declare class NotificationService {
    private readonly firebase;
    constructor(firebase: FirebaseService);
    subscribe(token: string, topic: string): Promise<void>;
    send(topic: string, title: string, body: string, data?: Record<string, string>): Promise<void>;
    sendToToken(token: string, title: string, body: string, data?: Record<string, string>): Promise<void>;
}
