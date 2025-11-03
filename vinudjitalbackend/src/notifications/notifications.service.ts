import { Injectable } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';

@Injectable()
export class NotificationService {
  constructor(private readonly firebase: FirebaseService) {}

  subscribe(token: string, topic: string) {
    return this.firebase.subscribeToTopic(token, topic);
  }

  send(topic: string, title: string, body: string, data?: Record<string, string>) {
    return this.firebase.sendToTopic(topic, title, body, data);
  }

  sendToToken(token: string, title: string, body: string, data?: Record<string, string>) {
    return this.firebase.sendToToken(token, title, body, data);
  }
}
