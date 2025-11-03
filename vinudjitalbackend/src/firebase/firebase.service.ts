import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as admin from 'firebase-admin';
import * as fs from 'fs';

@Injectable()
export class FirebaseService {
  private readonly logger = new Logger(FirebaseService.name);

  constructor(private readonly config: ConfigService) {
    this.init();
  }

  private init() {
    if (admin.apps.length > 0) return;

    const path = this.config.get<string>('FIREBASE_SERVICE_ACCOUNT_PATH');
    const json = this.config.get<string>('FIREBASE_SERVICE_ACCOUNT_JSON');
    let credential: admin.credential.Credential | undefined;

    try {
      if (json) {
        const obj = JSON.parse(json);
        credential = admin.credential.cert(obj as admin.ServiceAccount);
      } else if (path && fs.existsSync(path)) {
        const content = fs.readFileSync(path, 'utf8');
        const obj = JSON.parse(content);
        credential = admin.credential.cert(obj as admin.ServiceAccount);
      }
    } catch (e) {
      this.logger.error('Firebase servis hesabı ayrıştırma/başlatma hatası', e as Error);
    }

    admin.initializeApp({
      credential: credential ?? admin.credential.applicationDefault(),
    });
    this.logger.log('Firebase Admin başlatıldı');
  }

  async subscribeToTopic(token: string, topic: string) {
    try {
      await admin.messaging().subscribeToTopic([token], topic);
      this.logger.log(`Token konuya abone edildi: ${topic}`);
    } catch (e) {
      this.logger.error('Konuya abonelik sırasında hata oluştu', e as Error);
      throw e;
    }
  }

  async sendToTopic(topic: string, title: string, body: string, data?: Record<string, string>) {
    try {
      await admin.messaging().send({
        topic,
        notification: { title, body },
        data,
      });
      this.logger.log(`Bildirim gönderildi: ${topic} - ${title}`);
    } catch (e) {
      this.logger.error('Bildirim gönderimi sırasında hata oluştu', e as Error);
      throw e;
    }
  }
}
