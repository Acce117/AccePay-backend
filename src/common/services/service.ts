import { BadRequestException, Inject, Injectable, NotFoundException, Type } from "@nestjs/common";
import { ICrudService } from "./service.interface";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { QueryFactory } from "./query-factory";
import { UserDocument } from "src/users/models/user.schema";

export interface ServiceOptions {
    model: any;
}

export function CrudBaseService<T>(
    options: ServiceOptions,
): Type<ICrudService<T>> {
    @Injectable()
    class Service implements ICrudService {
        @InjectModel(options.model.name) model: Model<any>;
        @Inject(QueryFactory) queryFactory: QueryFactory;

        getAll(params: any) {
            const query = this.queryFactory.selectQuery(this.model, params);
            return query.exec();
        }

        async exists(params) {
            const result = await this.model.findOne().where(params).exec();
            return result !== null;
        }

        getById(id: string, params) {
            const query = this.queryFactory.selectOne(this.model, { _id: id }, params);
            return query.exec();
        }

        getOne(whereParams, params) {
            const query = this.queryFactory.selectOne(this.model, whereParams, params);
            return query.exec();
        }

        async create(data: any, session = null) {
            let result = null;
            if (Array.isArray(data))
                result = this.model.insertMany(data, { session });
            else result = this.model.insertOne(data, { session });

            return result;
        }

        async update(id: any, data: any, session = null) {
            if (!await this.exists({ _id: id })) throw new NotFoundException();

            return this.model.findByIdAndUpdate(id, {
                $set: data,
            }, {
                new: true,
                session
            }).exec();
        }

        async delete(id: any, session = null) {
            const query = this.model.findByIdAndDelete(id, {
                session
            });
            return query.exec();
        }

        dataAmount(params: any) {
            return this.queryFactory.selectQuery(this.model, params['where'] ? { where: params['where'] } : null).countDocuments().exec();
        }
    }

    return Service;
}
