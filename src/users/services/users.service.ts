import { CrudBaseService } from "src/common/services/service";
import { User } from "../models/user.schema";

export class UserService extends CrudBaseService<User>({
    model: User,
}) {}

