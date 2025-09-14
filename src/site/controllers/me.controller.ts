import { Controller, Get, Inject, Query } from "@nestjs/common";
import { JWT } from "src/common/decorators/jwt.decorator";
import { MeService } from "../services/me.service";
import { NotificationService } from "src/notifications/services/notifications.service";

@Controller("/me")
export class MeController {
    @Inject(MeService) service: MeService;
    @Inject(NotificationService) notificationService: NotificationService;

    @Get()
    async me(@JWT() jwt) {
        try {
            return await this.service.me(jwt);
        } catch (err) {
            return err;
        }
    }

    @Get('/pay_requests')
    getPayRequests(@JWT() jwt, @Query() query) {
        try { 
            return this.service.getPayRequests(jwt, query);
        } catch (err) {
            return err;
        }
    }

    @Get('/notifications')
    getNotifications(@JWT() jwt) {
        try {
            return this.service.getNotifications(jwt);
        } catch(err) {
            return err;
        }
    }
}
