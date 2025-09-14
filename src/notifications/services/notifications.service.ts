import { CrudBaseService } from "src/common/services/service";
import { Notification } from "../models/notification.schema";

export class NotificationService extends CrudBaseService<Notification>({
    model: Notification
}) {}