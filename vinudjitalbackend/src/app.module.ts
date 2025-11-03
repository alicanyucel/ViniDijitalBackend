import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { HealthController } from './health.controller';
import { FirebaseModule } from './firebase/firebase.module';
import { NotificationsController } from './notifications/notifications.controller';
import { NotificationService } from './notifications/notifications.service';
import { BlockchainListenerService } from './blockchain/blockchain-listener.service';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    FirebaseModule,
  ],
  controllers: [AppController, HealthController, NotificationsController],
  providers: [AppService, NotificationService, BlockchainListenerService],
})
export class AppModule {}
