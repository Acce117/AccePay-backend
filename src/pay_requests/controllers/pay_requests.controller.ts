import { CrudBaseController } from 'src/common/controllers/controller';
import { PayRequestsService } from '../services/pay_requests.service';
import { PayRequestDto } from '../dto/pay_requests.dto';
import { Body, Get, Inject, Param, Patch, Query, UseGuards } from '@nestjs/common';
import { PayRequestEntity } from '../entities/pay_request.entity';
import { BalanceService } from 'src/balance/balance.service';
import { Permission, PermissionGuard } from 'src/site/guards/permission.guard';
import { NotificationsGateway } from 'src/notifications/gateways/notifications.gateway';
import { PayRequestDocument } from '../models/pay_request.schema';
import { InjectQueue } from '@nestjs/bullmq';
import { NOTIFICATION_PROCESSOR_QUEUE_NAME } from 'src/notifications/services/notifications.consumer';
import { Queue } from 'bullmq';
import { PayRequestNotification } from 'src/notifications/classes/pay_requestNotification';

export class PayRequestsController extends CrudBaseController({
    prefix: 'pay_requests',
    dto: PayRequestDto,
    entity: PayRequestEntity,
    getAll: false,
    update: false,
    delete: false,
}) {
    @Inject(PayRequestsService) service: PayRequestsService;
    @Inject(BalanceService) balanceService: BalanceService;
    @Inject(NotificationsGateway) notifications: NotificationsGateway;

    constructor(@InjectQueue(NOTIFICATION_PROCESSOR_QUEUE_NAME) private notificationsQueue: Queue) {
        super();
    }

    @Get('user_pay_requests/:user_id')
    @Permission('pay_requests_getAll')
    @UseGuards(PermissionGuard)
    public async getUserPayRequests(@Param('user_id') user_id: string, @Query() params) {
        try {
            return this.service.getUserPayRequests(user_id, params);
        } catch (err) {
            return err;
        }
    }

    @Patch('update_request_status/:request_id')
    @Permission('pay_requests_update')
    @UseGuards(PermissionGuard)
    public async updateRequestStatus(@Param('request_id') request_id: string, @Body() body) {
        const request: PayRequestDocument = await this.transactionHandler.handle(async (session) => {
            const request = await this.service.updateRequestStatus(request_id, body, session);
            if(request.status === 'accepted')
                await this.balanceService.discount(request.amount, session);
            return request;
        });

        const notification = new PayRequestNotification('Pay request response', request.amount, request.status)
        
        if(request.status === 'accepted') {
            this.notificationsQueue.add('accepted_pay_request', {
                user_id: request.user.toString(),
                ...notification,
            });
        } else if(request.status === 'rejected') {
            
            this.notificationsQueue.add('rejected_pay_request', {
                user_id: request.user.toString(),
                ...notification,
            });
        }

        return request;
    }
}
