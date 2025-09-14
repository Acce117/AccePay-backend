import { Injectable } from "@nestjs/common";
import { isNumberString } from "class-validator";
import { Default__v, Document, IfAny, Model, Query, Require_id } from "mongoose";

type FindMongoQuery<T = any> = Query<IfAny<T, any, Document<unknown, {}, T, {}> & Default__v<Require_id<T>>>[], IfAny<T, any, Document<unknown, {}, T, {}> & Default__v<Require_id<T>>>, {}, T, "find", {}>;
type FindOneMongoQuery<T = any> = Query<IfAny<T, any, Document<unknown, {}, T, {}> & Default__v<Require_id<T>>>, IfAny<T, any, Document<unknown, {}, T, {}> & Default__v<Require_id<T>>>, {}, T, "findOne", {}>;

type MongoQuery<T = any> = FindMongoQuery<T> | FindOneMongoQuery<T>;

@Injectable()
export class QueryFactory {
    public selectQuery<T>(model: Model<T>, params) {
        let query = model.find();

        if (params) {
            if (params.relations)
                query = this.setRelations<T>(model, params.relations, query) as FindMongoQuery<T>;

            if (params['where'])
                query = this.where(model, query, params['where']) as FindMongoQuery<T>;
            if (params.limit) query = query.limit(params.limit);
            if (params.offset) query = query.skip(params.offset);
        }

        return query;
    }

    public selectOne<T>(model: Model<T>, whereConditions, params) {
        let query = model.findOne(whereConditions);

        if (params) {
            if (params.relations)
                query = this.setRelations<T>(model, params.relations, query) as FindOneMongoQuery<T>;
        }

        return query;
    }

    private setRelations<T>(model: Model<T>, relations: any[], query: MongoQuery<T>) {
        const populateConfiguration = [];

        relations.forEach((rel) => {
            const splitResult = rel.split('.');

            if (splitResult.length > 1) {
                populateConfiguration.push({
                    path: splitResult[0],
                    populate: {
                        path: splitResult[1],
                    },
                });
            } else {
                populateConfiguration.push(rel);
            }
        });
        query = query.populate(populateConfiguration);
        return query;
    }

    where<T>(model: Model<T>, query: MongoQuery<T>, params) {
        if (typeof params === 'string') {
            const orCondition = this.generateAbsoluteSearchCondition(model, params);
            query.where({
                $or: orCondition,
            })
        }
        else query = query.where(params)

        return query;
    }

    generateAbsoluteSearchCondition(model, params) {
        const paths = model.schema.paths;
        const orCondition = [];
        Object.keys(paths).forEach(path => {
            if (paths[path].instance === 'String')
                orCondition.push({ [path]: new RegExp(params, 'i') })
            else if (paths[path].instance === 'Number') {
                const isNumeric = isNumberString(params);
                if (isNumeric) orCondition.push({ [path]: params })
            }
        });

        return orCondition;
    }
}
