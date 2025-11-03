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

    let path = this.config.get<string>('FIREBASE_SERVICE_ACCOUNT_PATH');
    const json = this.config.get<string>('FIREBASE_SERVICE_ACCOUNT_JSON');
    let credential: admin.credential.Credential | undefined;

    try {
      if (json) {
        const obj = JSON.parse(json);
        credential = admin.credential.cert(obj as admin.ServiceAccount);
      } else {
        // Env ile gelmediyse, ortak kullanılan dosya adlarını dene
        const candidates = [
          path,
          'serviceAccountKey.json',
          './serviceAccountKey.json',
          `${process.cwd()}/serviceAccountKey.json`,
        ].filter(Boolean) as string[];

        for (const p of candidates) {
          try {
            if (p && fs.existsSync(p)) {
              const content = fs.readFileSync(p, 'utf8');
              const obj = JSON.parse(content);
              credential = admin.credential.cert(obj as admin.ServiceAccount);
              path = p;
              break;
            }
          } catch {}
        }
      }
    } catch (e) {
      this.logger.error('Firebase servis hesabı ayrıştırma/başlatma hatası', e as Error);
    }

    admin.initializeApp({
      credential: credential ?? admin.credential.applicationDefault(),
    });
    if (credential) {
      this.logger.log(`Firebase Admin başlatıldı (service account ile${path ? ' - ' + path : ''})`);
    } else {
      this.logger.warn('Firebase Admin applicationDefault ile başlatıldı. GOOGLE_APPLICATION_CREDENTIALS veya .env ayarlayın.');
    }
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

  async sendToToken(token: string, title: string, body: string, data?: Record<string, string>) {
    try {
      await admin.messaging().send({
        token,
        notification: { title, body },
        data,
      });
      this.logger.log(`Tek cihaza bildirim gönderildi: ${title}`);
    } catch (e) {
      this.logger.error('Tek cihaza bildirim gönderiminde hata oluştu', e as Error);
      throw e;
    }
  }
}
