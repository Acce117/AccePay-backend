import { Module } from '@nestjs/common';
import { BalanceService } from './balance.service';
import { BalanceController } from './balance.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Balance, BalanceSchema } from './schema/balance.schema';
import { UsersModule } from 'src/users/users.module';

@Module({
  controllers: [BalanceController],
  providers: [BalanceService],
  imports: [
    MongooseModule.forFeature([
      { name: Balance.name, schema: BalanceSchema, }
    ]),
    UsersModule,
  ],
  exports: [BalanceService]
})
export class BalanceModule {}
