import { CrudBaseController } from "src/common/controllers/controller";
import { RoleService } from "../services/roles.service";
import { Inject } from "@nestjs/common";
import { ICrudService } from "src/common/services/service.interface";
import { Role } from "../models/user.schema";

export class RoleController extends CrudBaseController({
    prefix: 'roles',
    create: false,
    delete: false,
    update: false,
}) {
    @Inject(RoleService) service: ICrudService<Role>;
}