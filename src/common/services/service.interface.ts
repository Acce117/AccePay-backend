import { Model } from "mongoose";
import { QueryFactory } from "./query-factory";

export interface ICrudService<T = any> {
    model: Model<T>;
    queryFactory: QueryFactory;
    getAll(params): Promise<T[]>;
    exists(params): Promise<boolean>;
    getById(id, params?): Promise<T>;
    getOne(whereParams, params): Promise<T>;
    create(data: T | T[], session?): Promise<T>;
    update(id, data: Partial<T>, session?): Promise<T>;
    delete(id, session?);
    dataAmount(params);
}

