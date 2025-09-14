import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type BalanceDocument = HydratedDocument<Balance>;

@Schema()
export class Balance {
    _id: string

    @Prop()
    balance: number
}

export const BalanceSchema = SchemaFactory.createForClass(Balance);