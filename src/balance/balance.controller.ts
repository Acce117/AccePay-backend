import { Controller, Get, UseGuards } from '@nestjs/common';
import { BalanceService } from './balance.service';
import { Permission, PermissionGuard } from 'src/site/guards/permission.guard';

@Controller('balance')
export class BalanceController {
  constructor(private readonly balanceService: BalanceService) {}

  @Get()
  @Permission('balance_get')
  @UseGuards(PermissionGuard)
  getBalance() {
    try {
      return this.balanceService.getBalance()
    } catch(err) {
      return err.message;
    }
  };
}
