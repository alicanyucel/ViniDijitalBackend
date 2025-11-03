import { Body, Controller, Post } from '@nestjs/common';
import { NotificationService } from './notifications.service';

@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notifications: NotificationService) {}

  @Post('subscribe')
  async subscribe(@Body() body: { token: string; topic?: string }) {
    const topic = body.topic || 'usdt-large-transfers';
    await this.notifications.subscribe(body.token, topic);
    return { ok: true, topic };
  }
}
