import { CrudBaseService } from "src/common/services/service";
import { Role } from "../models/user.schema";

export class RoleService extends CrudBaseService({
    model: Role,
}) {}
