import { Module } from '@nestjs/common';
import { NotificationsGateway } from './gateways/notifications.gateway';
import { MongooseModule } from '@nestjs/mongoose';
import { Notification, NotificationSchema } from './models/notification.schema';
import { NotificationService } from './services/notifications.service';
import { BullModule } from '@nestjs/bullmq';
import { NOTIFICATION_PROCESSOR_QUEUE_NAME, NotificationsConsumer } from './services/notifications.consumer';
import { JwtModule } from '@nestjs/jwt';
import { NotificationsController } from './controller/notifications.controller';

@Module({
  controllers: [NotificationsController],
  providers: [NotificationsGateway, NotificationService, NotificationsConsumer],
  imports: [
    JwtModule,
    MongooseModule.forFeature([
      {
        name: Notification.name,
        schema: NotificationSchema
      }
    ]),
    BullModule.registerQueue({
      name: NOTIFICATION_PROCESSOR_QUEUE_NAME,
      defaultJobOptions: {
        attempts: 3,
        backoff: {
          type: 'exponential',
          delay: 1000,
        },
      },
    }),
  ],
  exports: [NotificationsGateway, NotificationService, BullModule]
})
export class NotificationsModule { }
