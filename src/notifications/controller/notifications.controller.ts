import { Controller, Get, Inject, Param, Patch } from "@nestjs/common";
import { NotificationService } from "../services/notifications.service";
import { JwtService } from "@nestjs/jwt";
import { TransactionHandler } from "src/common/utils/transactionHandler";

@Controller('notifications')
export class NotificationsController {
    @Inject(NotificationService) service: NotificationService;
    @Inject(JwtService) jwtService: JwtService;
    @Inject('transaction-handler') transactionHandler: TransactionHandler;

    @Patch('/:id')
    readNotification(@Param('id') id: string) {
        return this.transactionHandler.handle((session)=> this.service.update(id, { state: 'read' }, session));
    }
}