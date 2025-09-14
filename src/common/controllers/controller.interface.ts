import { ICrudService } from "../services/service.interface";
import { TransactionHandlerType } from "../utils/transactionHandler";

export interface IController {
    service: ICrudService;
}
export interface ICrudController extends IController {
    transactionHandler: TransactionHandlerType;
    getAll(params);
    getById(id, params);
    create(body);
    update(id, body);
}
