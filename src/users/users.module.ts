import { Module } from "@nestjs/common";
import { UserController } from "./controllers/users.controller";
import { UserService } from "./services/users.service";
import { Role, RoleSchema, User, UserSchema } from "./models/user.schema";
import { ConfigModule } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";
import { Permission, PermissionSchema } from "./models/permission.schema";
import { RoleController } from "./controllers/roles.controller";
import { RoleService } from "./services/roles.service";

@Module({
    controllers: [UserController, RoleController],
    providers: [UserService, RoleService],
    exports: [UserService],
    imports: [
        ConfigModule,
        MongooseModule.forFeature([
            { name: User.name, schema: UserSchema },
            { name: Role.name, schema: RoleSchema },
            { name: Permission.name, schema: PermissionSchema}
        ]),
    ],
})
export class UsersModule {}
