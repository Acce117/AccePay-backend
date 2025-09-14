import { CrudBaseController } from "src/common/controllers/controller";
import { UserDto } from "../dto/user.dto";
import { UserService } from "../services/users.service";
import { UserEntity } from "../entities/user.entity";
import { ICrudService } from "src/common/services/service.interface";
import { User } from "../models/user.schema";
import { Inject, UseGuards, UseInterceptors } from "@nestjs/common";
import { Permission, PermissionGuard } from "src/site/guards/permission.guard";

export class UserController extends CrudBaseController({
    prefix: "users",
    dto: UserDto,
    entity: UserEntity,
    getAll: {
        decorators: [UseGuards(PermissionGuard), Permission('users_getAll')]
    },
    create: {
        decorators: [UseGuards(PermissionGuard), Permission('users_create')]
    },
    getById: {
        decorators: [UseGuards(PermissionGuard), Permission('users_getById')]
    },
    update: {
        decorators: [UseGuards(PermissionGuard), Permission('users_update')]
    },
    delete: {
        decorators: [UseGuards(PermissionGuard), Permission('users_delete')]
    }
}) {
    @Inject(UserService) service: ICrudService<User>;
}

