import {
    CanActivate,
    ExecutionContext,
    Inject,
    Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { jwtPayload } from 'src/common/decorators/jwt.decorator';
import { User } from 'src/users/models/user.schema';
import { UserService } from 'src/users/services/users.service';

export const Permission = Reflector.createDecorator<string>();

@Injectable()
export class PermissionGuard implements CanActivate {
    @Inject(UserService) userService: UserService;

    constructor(private reflector: Reflector) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        let result = true;

        const permission = this.reflector.get(Permission, context.getHandler());
        const payload = jwtPayload(context);

        const user: User = await this.userService.getById(payload.id_user, {
            relations: ['role.permissions'],
        });

        
        result = !!user.role.permissions.find(p => p.code === permission);

        return result;
    }
}
