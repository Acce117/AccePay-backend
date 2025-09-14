import { Inject, Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { NotificationService } from "src/notifications/services/notifications.service";
import { PayRequestsService } from "src/pay_requests/services/pay_requests.service";
import { UserService } from "src/users/services/users.service";

@Injectable()
export class MeService {
    @Inject(JwtService) jwtService: JwtService;
    @Inject(UserService) userService: UserService;
    @Inject(PayRequestsService) requestsService: PayRequestsService;
    @Inject(NotificationService) notificationService: NotificationService;

    public me(jwt) {
        const id_user = this.jwtService.decode(jwt).id_user;
        return this.userService.getById(id_user, {
            relations: ['role.permissions']
        });
    }

    getPayRequests(jwt, params) {
        const id_user = this.jwtService.decode(jwt).id_user;

        return this.requestsService.getUserPayRequests(id_user, params);
    }

    getNotifications(jwt) {
        const id_user = this.jwtService.decode(jwt).id_user;
        return this.notificationService.getAll({ where: { user: id_user, state: 'unread' }})
    }
}
