import { Body, Controller, Post, Logger } from '@nestjs/common';
import { NotificationService } from './notifications.service';

@Controller('notifications')
export class NotificationsController {
  private readonly logger = new Logger(NotificationsController.name);
  private static sentNotifications: Array<{ topic: string; title: string; body: string; data?: Record<string, string>; date: string }> = [];
  constructor(private readonly notifications: NotificationService) {}

  @Post('subscribe')
  async subscribe(@Body() body: { token: string; topic?: string }) {
    const topic = body.topic || 'usdt-large-transfers';
    this.logger.log(`Abonelik isteği alındı. Konu: ${topic}, Token kısaltma: ${body.token?.slice(0, 8)}...`);
    await this.notifications.subscribe(body.token, topic);
    return { ok: true, topic };
  }

  @Post('test')
  async test(@Body() body?: { topic?: string; title?: string; body?: string; data?: Record<string, string> }) {
    const topic = body?.topic || 'usdt-large-transfers';
    const title = body?.title || 'Test Bildirimi';
    const message = body?.body || 'Merhaba! Bu bir test bildirimidir.';
    const data = body?.data || { kind: 'test' };
    await this.notifications.send(topic, title, message, data);
    NotificationsController.sentNotifications.push({ topic, title, body: message, data, date: new Date().toISOString() });
    return { ok: true, topic };
  }

  @Post('send-to-token')
  async sendToToken(@Body() body: { token: string; title?: string; body?: string; data?: Record<string, string> }) {
    const title = body?.title || 'Token Test';
    const message = body?.body || 'Bu bildirim direkt tokena gönderildi';
    const data = body?.data || { kind: 'direct' };
    await this.notifications.sendToToken(body.token, title, message, data);
    NotificationsController.sentNotifications.push({ topic: 'direct', title, body: message, data, date: new Date().toISOString() });
    return { ok: true };
  }

  // Bildirimleri listeleyen GET endpoint
  @Post('list')
  getNotifications() {
    return { notifications: NotificationsController.sentNotifications.slice(-50).reverse() };
  }
}
