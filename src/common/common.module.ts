import { Global, Module } from "@nestjs/common";
import { QueryFactory } from "./services/query-factory";
import { TransactionHandler } from "./utils/transactionHandler";

@Module({
    providers: [
        QueryFactory,
        {
            useClass: TransactionHandler,
            provide: "transaction-handler",
        },
    ],
    exports: [QueryFactory, "transaction-handler"],
})
@Global()
export class CommonModule {}
