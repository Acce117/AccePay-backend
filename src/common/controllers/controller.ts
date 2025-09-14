import {
    applyDecorators,
    Body,
    Controller,
    Delete,
    Get,
    Inject,
    Param,
    Patch,
    Post,
    Query,
    Type,
} from "@nestjs/common";
import { ICrudController } from "./controller.interface";
import { ICrudService } from "../services/service.interface";
import { ValidateDtoPipe } from "../pipes/validateDto.pipe";
import { TransactionHandlerType } from "../utils/transactionHandler";
import { plainToInstance } from "class-transformer";
import { turnResultToObject } from "../utils/mongoModelToObject";

export interface EndPointOptions {
    decorators?: Array<MethodDecorator>;
}

export interface BaseControllerOptions extends EndPointOptions {
    prefix: string;
    dto?: any;
    entity?: any;
    getAll?: EndPointOptions | false;
    getById?: EndPointOptions | false;
    create?: EndPointOptions | false;
    update?: EndPointOptions | false;
    delete?: EndPointOptions | false;
}


function controllerDecorators(endpointOptions, httpMethodDecorator) {
    let result = [];
    if (endpointOptions ?? true) {
        if (endpointOptions) {
            if (endpointOptions.decorators) {
                result.push(...endpointOptions.decorators);
            }
        }
        result.push(httpMethodDecorator);
    }

    return result;
}


export function CrudBaseController(
    options: BaseControllerOptions,
): Type<ICrudController> {
    @applyDecorators(...(options.decorators ?? []))
    @Controller(options.prefix)
    class CrudController implements ICrudController {
        service: ICrudService;
        @Inject("transaction-handler")
        transactionHandler: TransactionHandlerType;

        @applyDecorators(...controllerDecorators(options.getAll, Get()))
        async getAll(@Query() params): Promise<any> {
            try {
                const result = turnResultToObject(await this.service.getAll(params));
                
                const count = await this.service.dataAmount(params);

                const pages = Math.ceil(count / params.limit);

                return {
                    count,
                    data: options.entity ? plainToInstance(options.entity, result) : result,
                };
            } catch (err) {
                return err.message;
            }
        }

        @Get("exists")
        exists(@Query() query) {
            try {
                return this.service.exists(query);
            } catch (err) {
                return err.message;
            }
        }

        @applyDecorators(...controllerDecorators(options.getById, Get(":id")))
        getById(@Param("id") id: string, @Query() query) {
            try {
                return this.service.getById(id, query)
                    .then(result => {
                        result = turnResultToObject(result);
                        return options.entity ? plainToInstance(options.entity, result) : result
                    });
            } catch (err) {
                return err;
            }
        }

        @applyDecorators(...controllerDecorators(options.create, Post()))
        create(@Body(new ValidateDtoPipe(options.dto, "create")) body) {
            return this.transactionHandler.handle((session) =>
                this.service.create(body, session)
                    .then(result => { 
                        result = turnResultToObject(result);
                        return options.entity ? plainToInstance(options.entity, result) : result
                    })
            );
        }

        @applyDecorators(...controllerDecorators(options.update, Patch(":id")))
        update(
            @Param("id") id: number,
            @Body(new ValidateDtoPipe(options.dto, "update")) body,
        ) {
            return this.transactionHandler.handle((session) =>
                this.service.update(id, body, session)
                    .then(result => { 
                        result = turnResultToObject(result);
                        return options.entity ? plainToInstance(options.entity, result) : result
                    })
            );
        }

        @applyDecorators(...controllerDecorators(options.delete, Delete(":id")))
        public delete(@Param("id") id: number) {
            return this.transactionHandler.handle((session) =>
                this.service.delete(id, session)
                    .then(result => { 
                        result = turnResultToObject(result);
                        return options.entity ? plainToInstance(options.entity, result) : result
                    })
            );
        }
    }

    return CrudController;
}
