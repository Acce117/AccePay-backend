import { Injectable } from "@nestjs/common";
import { InjectConnection } from "@nestjs/mongoose";
import { Connection } from "mongoose";

export type TransactionHandlerType = { handle(cb, errorCb?): any };

@Injectable()
export class TransactionHandler implements TransactionHandlerType {
    @InjectConnection() connection: Connection;

    public async handle(cb: CallableFunction, errorCb?: CallableFunction) {
        const session = await this.connection.startSession();
        let result = null;

        try {
            await session.startTransaction();

            result = await cb(session);

            await session.commitTransaction();
        } catch (e) {
            await session.abortTransaction();

            if (errorCb) errorCb();

            result = e;
        }

        await session.endSession();

        return result;
    }
}
