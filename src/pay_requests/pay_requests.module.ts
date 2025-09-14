import { Module } from '@nestjs/common';
import { PayRequestsController } from './controllers/pay_requests.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { PayRequest, PayRequestSchema } from './models/pay_request.schema';
import { PayRequestsService } from './services/pay_requests.service';
import { UsersModule } from 'src/users/users.module';
import { BalanceModule } from 'src/balance/balance.module';
import { NotificationsModule } from 'src/notifications/notifications.module';

@Module({
  controllers: [PayRequestsController],
  providers: [PayRequestsService],
  imports: [
    MongooseModule.forFeature([{
      name: PayRequest.name,
      schema: PayRequestSchema,
    }]),
    UsersModule,
    BalanceModule,
    NotificationsModule
  ],
  exports: [PayRequestsService]
})
export class PayRequestsModule {}
